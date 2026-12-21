import { useEffect } from "react";
import { prefersReducedMotion } from "../utils/motion";

export function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const targets = [...document.querySelectorAll("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.6,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            target.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
            target.dataset.reveal = "shown";
            observer.unobserve(target);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((el) => {
      el.dataset.reveal = "hidden";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.dataset.reveal = "";
        el.style.transitionDelay = "";
      });
    };
  }, []);
}
