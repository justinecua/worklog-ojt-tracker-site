import MetricChip from "./MetricChip";

export default function Session({ icon, title, timeIn, timeOut, className = "" }) {
  const Icon = icon;
  return (
    <div className={className}>
      <p className="mb-2 flex items-center gap-2 text-sm font-bold">
        <Icon className="h-4 w-4 text-brand" />
        {title}
      </p>
      <div className="grid grid-cols-2 gap-2">
        <MetricChip label="Time In" value={timeIn} />
        <MetricChip label="Time Out" value={timeOut} />
      </div>
    </div>
  );
}
