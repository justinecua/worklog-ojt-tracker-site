import { COMMENTS } from "../../constants/comments";

const TONES = [
  "bg-white text-[#1a1a2e]",
  "bg-[#ffcf33] text-[#1a1a2e]",
  "bg-[#7a6ff0] text-white",
  "bg-[#dcd8ff] text-[#2a2178]",
  "bg-[#241d63] text-white",
];

const SIZES = {
  md: "px-5 py-4 text-lg font-semibold leading-snug",
  lg: "px-6 py-5 text-xl font-bold leading-snug sm:text-2xl sm:leading-snug",
  full: "px-6 py-6 text-2xl font-bold leading-snug tracking-[-0.015em] sm:px-9 sm:py-8 sm:text-4xl sm:leading-snug",
  xl: "px-6 py-5 text-3xl font-extrabold leading-none tracking-[-0.03em] sm:text-5xl",
};

const BASIS = { full: "basis-full", lg: "basis-full md:basis-[30rem]" };

export default function Comments() {
  return (
    <section id="comments" className="bg-hero text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2
          data-reveal=""
          aria-label="Salamat!"
          className="hop text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-7xl"
        >
          {[..."Salamat!"].map((letter, i) => (
            <span key={i} aria-hidden="true" style={{ "--order": i }}>
              {letter}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-lg text-white/85">
          From OJT students, friends, and family.
        </p>

        <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-7 sm:mt-14">
          {COMMENTS.map(({ name, text, size = "md" }, i) => (
            <li
              key={`${name}-${text}`}
              data-reveal=""
              className={`pop flex max-w-full grow flex-col ${BASIS[size] ?? ""}`}
            >
              <figure className="flex grow flex-col">
                <blockquote
                  className={`bubble flex grow items-center break-words rounded-3xl rounded-bl-md ${SIZES[size]} ${TONES[i % TONES.length]}`}
                >
                  <p className="min-w-0">{text}</p>
                </blockquote>
                <figcaption className="mt-2 pl-1 text-sm text-white/80">
                  {name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
