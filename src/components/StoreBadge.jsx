export default function StoreBadge({ href, logo, eyebrow, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex h-[52px] items-center gap-2.5 rounded-[10px] border border-[#a6a6a6] bg-black pl-3.5 pr-5 text-left text-white transition hover:-translate-y-1 hover:bg-[#1c1c1c]">
      {logo}
      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-medium">{eyebrow}</span>
        <span className="mt-1 text-[19px] font-semibold tracking-[-0.01em]">
          {label}
        </span>
      </span>
    </a>
  );
}
