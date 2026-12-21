import { ChevronRight } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { FAQS } from "../../constants/faqs";

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <SectionTitle title="Common questions" />

      <div className="divide-y divide-line border-y border-line">
        {FAQS.map((f) => (
          <details key={f.q} data-reveal="" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-bold hover:text-brand">
              {f.q}
              <ChevronRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-90" />
            </summary>
            <p className="max-w-2xl pb-6 text-[15px] leading-7 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
