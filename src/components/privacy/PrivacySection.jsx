import Card from "../Card";

export default function PrivacySection({ heading, children }) {
  return (
    <div className="space-y-2.5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
        {heading}
      </h2>
      <Card className="p-5">{children}</Card>
    </div>
  );
}
