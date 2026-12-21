import AppleLogo from "./AppleLogo";
import PlayLogo from "./PlayLogo";
import StoreBadge from "./StoreBadge";
import { APP_STORE_URL, PLAY_STORE_URL } from "../constants/app";

export default function StoreButtons({ className = "" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <StoreBadge
        href={APP_STORE_URL}
        logo={<AppleLogo className="h-7 w-7" />}
        eyebrow="Download on the"
        label="App Store"
      />
      <StoreBadge
        href={PLAY_STORE_URL}
        logo={<PlayLogo className="h-6 w-6" />}
        eyebrow="GET IT ON"
        label="Google Play"
      />
    </div>
  );
}
