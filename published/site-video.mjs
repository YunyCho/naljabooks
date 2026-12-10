import { c as jsx, o as initializeJsxRuntime } from "./react.Bu1HTcmY.mjs";

initializeJsxRuntime();

export function renderSiteVideo(url, borderRadius) {
  if (url !== "./media/nalkku-kit.mp4") return null;

  return jsx("video", {
    className: "site-video",
    style: { borderRadius },
    controls: true,
    playsInline: true,
    preload: "none",
    "aria-label": "꾸러미 30초",
    src: url,
    poster: "./media/nalkku-kit.jpg",
  });
}
