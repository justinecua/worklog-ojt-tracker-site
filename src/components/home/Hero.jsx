import StoreButtons from "../StoreButtons";
import UpdatesDialog from "./UpdatesDialog";
import { DOWNLOADS } from "../../constants/app";
import timeCardPhone from "../../assets/app-time-card.webp";
import timeCardPhoneSmall from "../../assets/app-time-card-1020.webp";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-hero text-white">
      <div className="mx-auto grid max-w-6xl px-4 lg:h-[39rem] lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div className="self-center py-12 sm:py-16 lg:py-0">
          <h1 className="text-[3.25rem] font-extrabold leading-none tracking-[-0.04em] sm:text-7xl lg:text-[5.25rem]">
            <span className="line-mask">
              <span className="animate-line">Your DTR,</span>
            </span>{" "}
            <span className="line-mask">
              <span className="animate-line" style={{ animationDelay: "120ms" }}>
                now digital.
              </span>
            </span>
          </h1>
          <p style={{ animationDelay: "350ms" }} className="animate-enter mt-6 max-w-lg text-lg leading-8 text-white/85">
            Log your time in and time out. Worklog fills in your time card, adds
            up your OJT hours, and tells you when you&apos;ll finish.
          </p>
          <div style={{ animationDelay: "470ms" }} className="animate-enter mt-8">
            <StoreButtons />
          </div>
          <div style={{ animationDelay: "590ms" }} className="animate-enter mt-6 text-[15px] leading-7 text-white/85">
            {DOWNLOADS} downloads. Free, offline, no account.{" "}
            <UpdatesDialog />
          </div>
        </div>

        <div className="relative h-[26rem] sm:h-[32rem] lg:h-auto">
          <div className="animate-rise absolute left-1/2 top-0 w-[28rem] -translate-x-[57%] sm:w-[34rem] lg:top-6 lg:w-[36rem]">
            <img
              src={timeCardPhone}
              srcSet={`${timeCardPhoneSmall} 1020w, ${timeCardPhone} 1728w`}
              sizes="(min-width: 64rem) 36rem, (min-width: 40rem) 34rem, 28rem"
              width="1728"
              height="2922"
              alt="Worklog's Time Card (DTR) screen for December 2026, with morning and afternoon times and daily totals"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
