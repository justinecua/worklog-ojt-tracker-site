import { FileText } from "lucide-react";
import CardTitle from "./CardTitle";
import MetricChip from "./MetricChip";
import ProgressRing from "./ProgressRing";

export default function ProgressPreview() {
  return (
    <>
      <div className="flex items-center justify-between">
        <CardTitle>OJT Progress</CardTitle>
        <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-brand-100 bg-canvas px-3 py-1.5 text-xs font-bold">
          <FileText className="h-3.5 w-3.5" />
          PDF Report
        </span>
      </div>
      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        <ProgressRing percent={68} size={140} stroke={12} />
        <div className="w-full flex-1 space-y-2">
          <MetricChip
            label="Days Logged"
            value="41"
            valueClassName="text-brand"
          />
          <MetricChip
            label="Total Logged"
            value="326h 0m"
            valueClassName="text-success"
          />
          <MetricChip
            label="Remaining"
            value="154h 0m"
            valueClassName="text-danger"
          />
        </div>
      </div>
    </>
  );
}
