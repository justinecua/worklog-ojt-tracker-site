import CountUp from "./CountUp";

export default function StatBox({ value, label }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-0.5 rounded-xl border border-brand-100 bg-canvas py-3">
      <span className="text-2xl font-extrabold text-brand">
        <CountUp value={value} />
      </span>
      <span className="text-[10px] font-medium tracking-[0.03em] text-muted">
        {label}
      </span>
    </div>
  );
}
