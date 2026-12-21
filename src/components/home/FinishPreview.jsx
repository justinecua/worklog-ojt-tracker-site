import CardTitle from "./CardTitle";
import StatBox from "./StatBox";

export default function FinishPreview() {
  return (
    <>
      <CardTitle>Projected Finish</CardTitle>
      <p className="mt-3 text-3xl font-extrabold tracking-tight">
        Dec 12, 2026
      </p>
      <div className="my-5 h-px bg-brand-100" />
      <CardTitle>Logging Streak</CardTitle>
      <div className="mt-3 flex gap-2">
        <StatBox value={14} label="CURRENT (DAYS)" />
        <StatBox value={21} label="LONGEST (DAYS)" />
      </div>
    </>
  );
}
