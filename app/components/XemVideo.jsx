"use client";

// Cửa sổ xem video dùng chung cho cả trang (Vimeo hoặc Wistia).
// Cách gọi:
//   moVideo("mã-vimeo")                         video Vimeo dọc
//   moVideo({ wistia: "mã", ngang: true })      video Wistia ngang
//   moVideo(motVideoTrongNoiDung)               truyền thẳng 1 video trong noi-dung.js

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Đường link nhúng của video, tự chạy (muted = tắt tiếng, dùng cho video chạy nền)
export function linkNhung(v, { nen = false } = {}) {
  if (v.wistia) {
    const chung = `autoPlay=true&playerColor=f75981&fullscreenButton=true`;
    return nen
      ? `https://fast.wistia.net/embed/iframe/${v.wistia}?${chung}&muted=true&endVideoBehavior=loop&playbar=false&controlsVisibleOnLoad=false&playButton=false&volumeControl=false&settingsControl=false&smallPlayButton=false`
      : `https://fast.wistia.net/embed/iframe/${v.wistia}?${chung}`;
  }
  return nen
    ? `https://player.vimeo.com/video/${v.vimeo}?background=1&autoplay=1&loop=1&muted=1`
    : `https://player.vimeo.com/video/${v.vimeo}?autoplay=1`;
}

export function moVideo(video, ngang = false) {
  const v = typeof video === "string" ? { vimeo: video, ngang } : video;
  // file mp4 lưu trên trang: phát bằng thẻ video có sẵn của trình duyệt
  const chiTiet = v.mp4 ? { ma: v.mp4, mp4: true, ngang: !!v.ngang } : { ma: linkNhung(v), ngang: !!v.ngang };
  window.dispatchEvent(new CustomEvent("xem-video", { detail: chiTiet }));
}

export default function XemVideo() {
  const [ma, setMa] = useState(null);
  const [ngang, setNgang] = useState(false);
  const [laMp4, setLaMp4] = useState(false);

  useEffect(() => {
    const mo = (e) => {
      setMa(e.detail.ma);
      setNgang(e.detail.ngang);
      setLaMp4(!!e.detail.mp4);
    };
    const phim = (e) => e.key === "Escape" && setMa(null);
    window.addEventListener("xem-video", mo);
    window.addEventListener("keydown", phim);
    return () => {
      window.removeEventListener("xem-video", mo);
      window.removeEventListener("keydown", phim);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = ma ? "hidden" : "";
  }, [ma]);

  return (
    <AnimatePresence>
      {ma && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setMa(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            onClick={() => setMa(null)}
            aria-label="Đóng video"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className={`overflow-hidden rounded-2xl bg-black ${
              ngang ? "aspect-video w-full max-w-[1100px]" : "aspect-[9/16] h-[86vh] max-w-full"
            }`}
          >
            {laMp4 ? (
              <video src={ma} autoPlay controls playsInline className="h-full w-full bg-black object-contain" />
            ) : (
            <iframe
              src={ma}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Video"
            />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
