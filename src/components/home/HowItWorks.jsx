import SectionTitle from "../SectionTitle";
import { STEPS } from "../../constants/steps";

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle title="From day one to your last hour" />
      <ol data-reveal="" className="steps mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            style={{ "--order": i }}
            className="step relative pt-5"
          >
            <h3 className="text-lg font-bold">
              {i + 1}. {s.title}
            </h3>
            <p className="mt-2 text-[15px] leading-7 text-muted">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
