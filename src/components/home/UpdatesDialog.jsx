import { useRef } from "react";
import { X } from "lucide-react";
import { LATEST_UPDATE } from "../../constants/updates";

export default function UpdatesDialog() {
  const dialogRef = useRef(null);
  const { date, versions, changes, note } = LATEST_UPDATE;
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
      >
        See what&apos;s new
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="updates-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="animate-open m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-xl bg-surface p-0 text-left text-ink backdrop:bg-black/60"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex items-start justify-between gap-4 bg-hero px-5 pb-5 pt-6 text-white sm:px-8 sm:pt-7">
            <div>
              <h2
                id="updates-title"
                className="text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-5xl"
              >
                {date}
              </h2>
              <p className="mt-3 text-[15px] font-medium leading-6">
                What&apos;s new in {versions}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="overflow-y-auto overscroll-contain px-5 pb-6 sm:px-8 sm:pb-8">
            {changes.map(({ label, items }) => (
              <section
                key={label}
                className="grid gap-2 border-b border-line py-5 sm:grid-cols-[5.5rem_1fr] sm:gap-4"
              >
                <h3 className="text-base font-extrabold leading-7 text-brand">
                  {label}
                </h3>
                <ul className="space-y-2 text-base leading-7">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="pt-5 text-base font-bold leading-7">{note}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
