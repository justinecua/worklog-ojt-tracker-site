export default function SectionTitle({ title, subtitle }) {
  return (
    <div data-reveal="" className="reveal-title max-w-2xl">
      <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-7 text-muted">{subtitle}</p>
      )}
    </div>
  );
}
