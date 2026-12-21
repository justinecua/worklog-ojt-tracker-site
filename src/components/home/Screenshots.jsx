import { useState } from "react";
import PhoneFrame from "./PhoneFrame";
import ScreenshotViewer from "./ScreenshotViewer";
import { SCREENSHOTS } from "../../constants/screenshots";
import { fanPosition } from "../../utils/screenshots";

export default function Screenshots() {
  const [open, setOpen] = useState(null);

  return (
    <section
      id="screenshots"
      className="relative isolate overflow-hidden bg-soft py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-64 -z-10 aspect-square w-[160vw] -translate-x-1/2 rounded-full bg-soft-deep sm:top-80 lg:top-[22rem]"
      />

      <h2 className="px-4 text-center text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-7xl">
        A look inside
      </h2>

      <ul
        data-reveal=""
        className="deal mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-x-5 gap-y-10 px-4 sm:grid-cols-3 sm:gap-x-8 lg:mt-16 lg:max-w-[86rem] lg:grid-cols-6 lg:gap-x-4 lg:px-10"
      >
        {SCREENSHOTS.map(({ src, title, desc }, i) => (
          <li key={title} style={fanPosition(i, SCREENSHOTS.length)} className="deal-item group">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View the ${title.toLowerCase()} screenshot full size`}
              className="deal-phone block w-full cursor-zoom-in rounded-[1.3rem] sm:rounded-[1.9rem]"
            >
              <PhoneFrame
                src={src}
                alt={`Worklog ${title.toLowerCase()} screen`}
              />
            </button>
            <h3 className="mt-6 text-center text-lg font-bold transition-colors group-hover:text-brand">
              {title}
            </h3>
            <p className="mx-auto mt-1 max-w-[13rem] text-center text-sm leading-6 text-muted">
              {desc}
            </p>
          </li>
        ))}
      </ul>

      <ScreenshotViewer screens={SCREENSHOTS} index={open} onChange={setOpen} />
    </section>
  );
}
