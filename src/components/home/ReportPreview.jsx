import { PAPER_SIZES, REPORT_THEMES } from "../../constants/features";

export default function ReportPreview() {
  return (
    <>
      <p className="text-[15px] font-bold">Choose Report Theme</p>
      <p className="text-xs text-muted">Select a color style for your PDF</p>
      <div className="mt-4 divide-y divide-brand-100 rounded-[14px] border border-brand-100">
        {REPORT_THEMES.map((t, i) => (
          <div
            key={t.name}
            className={`demo-pop flex items-center gap-3 px-3 py-2.5 ${
              i === 1 ? "bg-brand-50" : ""
            }`}
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full ring-1 ring-ink/20"
              style={{ backgroundColor: t.color }}
            />
            <span className="text-sm font-semibold">{t.name}</span>
            <span className="ml-auto truncate text-[11px] text-muted">
              {t.desc}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
        Paper Size
      </p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {PAPER_SIZES.map((size, i) => (
          <span
            key={size}
            className={`rounded-xl border py-2 text-center text-xs font-bold ${
              i === 0
                ? "border-brand bg-brand-50 text-brand"
                : "border-brand-100 text-muted"
            }`}
          >
            {size}
          </span>
        ))}
      </div>
      <div className="mt-4 rounded-[14px] bg-brand py-3 text-center text-sm font-bold text-white">
        Generate PDF
      </div>
    </>
  );
}
