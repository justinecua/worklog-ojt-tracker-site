import SectionTitle from "../SectionTitle";
import FeatureRow from "./FeatureRow";
import FinishPreview from "./FinishPreview";
import LogPreview from "./LogPreview";
import ProgressPreview from "./ProgressPreview";
import ReportPreview from "./ReportPreview";
import { MORE_FEATURES } from "../../constants/features";

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <SectionTitle title="No paper card to lose, no hours to add up" />

      <div className="mt-12">
        <FeatureRow
          title="Log your real hours"
          desc="Pick a date and enter your morning and afternoon times. Only worked half a day? Turn off the afternoon session and only your morning counts."
        >
          <LogPreview />
        </FeatureRow>

        <FeatureRow
          title="See what's left"
          desc="Set your required hours once. Every log you save updates your total, and the ring goes from red to amber to green as you get closer."
        >
          <ProgressPreview />
        </FeatureRow>

        <FeatureRow
          title="Know when you'll finish"
          desc="Worklog projects your finish date from your own pace. You also get your logging streak, overtime and undertime, and hours per month."
        >
          <FinishPreview />
        </FeatureRow>

        <FeatureRow
          title="Hand in a clean report"
          desc="Your student, company, and supervisor details are filled in for you. Choose one of five colors and a paper size, preview it, then save or share the PDF."
        >
          <ReportPreview />
        </FeatureRow>
      </div>

      <dl className="grid gap-x-12 gap-y-8 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
        {MORE_FEATURES.map((f) => (
          <div key={f.title}>
            <dt className="font-bold">{f.title}</dt>
            <dd className="mt-1 text-[15px] leading-7 text-muted">{f.desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
