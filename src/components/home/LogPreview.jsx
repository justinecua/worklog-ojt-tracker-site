import { Sun, Sunset } from "lucide-react";
import CardTitle from "./CardTitle";
import Session from "./Session";
import Toggle from "./Toggle";

export default function LogPreview() {
  return (
    <>
      <CardTitle>October 20, 2026</CardTitle>
      <div className="mt-5 space-y-4">
        <Session
          icon={Sun}
          title="Morning"
          timeIn="8:00 AM"
          timeOut="12:00 PM"
        />
        <div className="flex items-center justify-between rounded-xl border border-brand-100 px-3 py-2.5">
          <span className="text-sm font-semibold">Afternoon Session</span>
          <Toggle on />
        </div>
        <Session
          icon={Sunset}
          title="Afternoon"
          className="demo-after"
          timeIn="1:00 PM"
          timeOut="5:00 PM"
        />
      </div>
    </>
  );
}
