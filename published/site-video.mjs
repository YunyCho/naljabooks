import { c as jsx, o as initializeJsxRuntime } from "./react.Bu1HTcmY.mjs";

initializeJsxRuntime();

const siteVideos = {
  "./media/nalkku-kit.mp4": {
    label: "꾸러미 30초",
    poster: "./media/nalkku-kit.jpg",
  },
  "./media/nalkku-introduction.mp4": {
    label: "날꾸 소개영상 72초",
    poster: "./media/nalkku-introduction.png",
    captions: "./media/nalkku-introduction.ko.vtt",
  },
};

export function renderSiteVideo(url, borderRadius) {
  const video = siteVideos[url];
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
    children: video.captions && jsx("track", {
      kind: "captions",
      src: video.captions,
      srcLang: "ko",
      label: "한국어",
    }),
  });
}
