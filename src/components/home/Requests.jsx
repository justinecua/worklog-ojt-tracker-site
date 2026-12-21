import SectionTitle from "../SectionTitle";
import { CONTACT_EMAIL } from "../../constants/app";
import { REQUESTS } from "../../constants/requests";

export default function Requests() {
  return (
    <section id="requests" className="overflow-x-clip mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle title="You asked. Now it's in the app." />

      <ul className="mt-10 space-y-12 sm:mt-14">
        {REQUESTS.map(({ quote, from, title, desc }) => (
          <li
            key={title}
            data-reveal=""
            className="pair grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-14"
          >
            <figure>
              <blockquote className="break-words rounded-3xl rounded-bl-md border border-line bg-surface px-6 py-5 text-lg font-semibold leading-relaxed">
                {quote}
              </blockquote>
              <figcaption className="mt-2 pl-1 text-sm text-muted">
                {from}
              </figcaption>
            </figure>
            <div className="answer relative pl-6 md:mb-7">
              <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2 text-base leading-7 text-muted">{desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-base text-muted">
        Missing something?{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-bold text-brand underline underline-offset-4"
        >
          Send your idea
        </a>
      </p>
    </section>
  );
}
