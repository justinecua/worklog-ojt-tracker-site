import lightVideo from "../assets/demo-light.mp4";
import lightPoster from "../assets/demo-light-poster.jpg";
import darkVideo from "../assets/demo-dark.mp4";
import darkPoster from "../assets/demo-dark-poster.jpg";

export const DEMO_VIDEOS = {
  light: { src: lightVideo, poster: lightPoster },
  dark: { src: darkVideo, poster: darkPoster },
};

export const DEMO_MOMENTS = [
  {
    title: "Mark the day",
    desc: "Tap a date and save it as work, holiday, or absent.",
  },
  {
    title: "Check your progress",
    desc: "See your total, remaining hours, and estimated finish date.",
  },
  {
    title: "Open your time card",
    desc: "Your DTR for the month is already filled in, ready to download.",
  },
];
