import { useEffect, useRef, useState } from "react";
import { useTheme } from "./useTheme";
import { prefersReducedMotion } from "../utils/motion";

export function useDemoVideo() {
  const videoRef = useRef(null);
  const stoppedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const theme = useTheme();

  const toggle = () => {
    const video = videoRef.current;
    stoppedRef.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stoppedRef.current)
          video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [theme]);

  return { videoRef, theme, playing, setPlaying, toggle };
}
