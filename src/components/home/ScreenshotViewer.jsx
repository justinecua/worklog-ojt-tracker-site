import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useScreenshotViewer } from "../../hooks/useScreenshotViewer";

const control =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30";

export default function ScreenshotViewer({ screens, index, onChange }) {
  const screen = index === null ? null : screens[index];
  const { dialogRef, close, move, onKeyDown, onTouchStart, onTouchEnd, onClick } =
    useScreenshotViewer({ index, count: screens.length, onChange });

  return (
    <dialog
      ref={dialogRef}
      aria-label="Screenshot viewer"
      onClose={() => onChange(null)}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-[#15113f]/70 backdrop:backdrop-blur-lg"
    >
      {screen && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p aria-live="polite" className="text-lg font-bold">
              {screen.title}{" "}
              <span className="font-medium text-white/85">
                {index + 1} of {screens.length}
              </span>
            </p>
            <button type="button" onClick={close} aria-label="Close" className={control}>
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center gap-10 px-4 pb-5">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous screenshot"
              className={`${control} max-sm:absolute max-sm:left-3 max-sm:bg-black/50`}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <img
              key={index}
              src={screen.src}
              width="1206"
              height="2622"
              alt={`Worklog ${screen.title.toLowerCase()} screen`}
              className="animate-open h-auto max-h-full w-auto min-w-0 max-w-full rounded-[1.25rem] object-contain shadow-2xl shadow-black/40"
            />
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next screenshot"
              className={`${control} max-sm:absolute max-sm:right-3 max-sm:bg-black/50`}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
