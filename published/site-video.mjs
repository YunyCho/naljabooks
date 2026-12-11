import { c as jsx, o as initializeJsxRuntime } from "./react.Bu1HTcmY.mjs";

initializeJsxRuntime();

const videos = {
  "./media/nalkku-kit.mp4": {
    label: "꾸러미 30초",
    poster: "./media/nalkku-kit.jpg",
  },
  "./media/nalkku-introduction-2026-12-11.mp4": {
    label: "날자꾸러미 소개 영상",
    poster: "./media/nalkku-introduction-2026-12-11.jpg",
  },
};

export function renderSiteVideo(url, borderRadius) {
  const video = videos[url];
  if (!video) return null;

  return jsx("video", {
    className: "site-video",
    style: { borderRadius },
    controls: true,
    playsInline: true,
    preload: "none",
    "aria-label": video.label,
    src: url,
    poster: video.poster,
  });
}
