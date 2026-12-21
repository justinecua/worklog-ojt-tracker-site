import { Pause, Play } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { DEMO_MOMENTS, DEMO_VIDEOS } from "../../constants/demo";
import { useDemoVideo } from "../../hooks/useDemoVideo";

export default function VideoSection() {
  const { videoRef, theme, playing, setPlaying, toggle } = useDemoVideo();
  const Icon = playing ? Pause : Play;

  return (
    <section
      id="video"
      className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-12"
    >
      <div>
        <SectionTitle title="Watch it go from calendar to time card" />
        <dl className="mt-8 space-y-6">
          {DEMO_MOMENTS.map((m) => (
            <div key={m.title} data-reveal="">
              <dt className="text-lg font-bold">{m.title}</dt>
              <dd className="mt-1 text-base leading-7 text-muted">{m.desc}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mx-auto w-full max-w-[29rem]">
        <video
          key={theme}
          ref={videoRef}
          {...DEMO_VIDEOS[theme]}
          className="block aspect-[9/16] w-full"
          aria-label="Worklog demo: logging days on the calendar, checking progress, and opening the time card"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          muted
          loop
          playsInline
          preload="none"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-brand hover:text-brand"
        >
          <Icon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
