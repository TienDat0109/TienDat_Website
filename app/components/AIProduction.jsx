"use client";

// AI Production (mẫu Bubble):
// 1) các bộ ảnh AI xếp theo bố cục của Bubble, bấm vào ảnh để xem lớn
// 2) phần Trước / Sau (chỉ hiện khi đã có ảnh thật trong noi-dung.js)
// 3) ảnh tách thành nhiều lát, kéo trang thì ghép lại rồi chuyển thành video

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { X, Play } from "lucide-react";
import { AI_PRODUCTION, BO_ANH_AI, TRUOC_SAU, VIDEO_AI_NOI_BAT, VIDEO_MIAMI } from "../noi-dung";
import { moVideo } from "./XemVideo";

const muot = [0.16, 1, 0.3, 1];

function O({ src, xam, onClick, className = "" }) {
  return (
    <button
      onClick={() => onClick?.(src)}
      className={`group relative overflow-hidden rounded-lg bg-[#1c1c1d] ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width:1024px) 280px, 50vw"
        className={`object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
          xam ? "brightness-[0.8] grayscale group-hover:brightness-100 group-hover:grayscale-0" : ""
        }`}
      />
    </button>
  );
}

// Một hộp ảnh theo bố cục Bubble
function HopAnh({ nhan, phu, anh, xam = false, chamXanh = false, onMo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: muot }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/5 bg-[#111] p-5 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3 font-shoulders text-[17px] font-bold uppercase tracking-[0.06em]">
        <span className={`h-2.5 w-2.5 rounded-full ${chamXanh ? "animate-pulse bg-emerald-500" : xam ? "border border-zinc-500 bg-zinc-700" : "nen-nhan"}`} />
        <span className={xam ? "text-white/55" : "text-white"}>{nhan}</span>
      </div>

      {anh.length >= 5 ? (
        <div
          className="grid h-[300px] gap-[6px] sm:h-[340px]"
          style={{ gridTemplateColumns: "1fr 1.3fr 1fr", gridTemplateRows: "1fr 1fr" }}
        >
          <O src={anh[0]} xam={xam} onClick={onMo} className="row-span-2 my-[18%]" />
          <div className="row-span-2 grid gap-[6px]" style={{ gridTemplateRows: "1.1fr 1fr" }}>
            <O src={anh[1]} xam={xam} onClick={onMo} />
            <div className="grid grid-cols-2 gap-[6px]">
              <O src={anh[2]} xam={xam} onClick={onMo} />
              <O src={anh[3]} xam={xam} onClick={onMo} />
            </div>
          </div>
          <O src={anh[4]} xam={xam} onClick={onMo} className="row-span-2 my-[18%]" />
        </div>
      ) : (
        <div className="grid h-[300px] grid-cols-2 gap-[6px] sm:h-[340px]">
          {anh.slice(0, 4).map((a) => (
            <O key={a} src={a} xam={xam} onClick={onMo} />
          ))}
        </div>
      )}

      {phu && <p className="mt-5 text-[15px] text-white/55">{phu}</p>}
    </motion.div>
  );
}

function XemAnhLon({ src, dong }) {
  useEffect(() => {
    const phim = (e) => e.key === "Escape" && dong();
    window.addEventListener("keydown", phim);
    return () => window.removeEventListener("keydown", phim);
  }, [dong]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={dong}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
    >
      <button aria-label="Đóng" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-black">
        <X className="h-5 w-5" />
      </button>
      <motion.img
        initial={{ scale: 0.94 }}
        animate={{ scale: 1 }}
        src={src}
        alt=""
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] max-w-full rounded-xl object-contain"
      />
    </motion.div>
  );
}

const SO_LAT = 18;

function AnhGhepThanhVideo() {
  const khung = useRef(null);
  const { scrollYProgress } = useScroll({ target: khung, offset: ["start end", "end start"] });
  const khe = useTransform(scrollYProgress, [0.1, 0.5], ["26px", "0px"]);
  const moAnh = useTransform(scrollYProgress, [0.48, 0.56], [1, 0]);
  const moVideoLop = useTransform(scrollYProgress, [0.5, 0.58], [0, 1]);
  const moGoiY = useTransform(scrollYProgress, [0, 0.25], [0.8, 0]);
  const [chay, setChay] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setChay(v > 0.48 && v < 0.95));
  const v = VIDEO_AI_NOI_BAT;

  return (
    <div ref={khung} className="relative mt-24 min-h-[170vh] w-full">
      <div className="sticky top-0 flex h-screen w-full items-center">
        <div className="relative h-[86vh] w-full overflow-hidden rounded-3xl bg-black">
          {/* ảnh tách lát */}
          <motion.div style={{ gap: khe, opacity: moAnh }} className="pointer-events-none flex h-full w-full flex-col">
            {Array.from({ length: SO_LAT }).map((_, i) => (
              <div key={i} className="relative flex-1 overflow-hidden">
                <div className="absolute left-0 right-0" style={{ height: `${SO_LAT * 100}%`, top: `-${i * 100}%` }}>
                  <img src={v.anh} alt="" className="h-full w-full object-cover" />
                </div>
              </div>
            ))}
          </motion.div>

          {/* video sau khi ghép xong */}
          <motion.div style={{ opacity: moVideoLop }} className="absolute inset-0 z-20">
            <img src={v.anh} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.35]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 p-6 md:flex-row md:gap-14">
              <div className="max-w-[360px] text-center md:text-left">
                <span className="chu-nhan text-[15px] font-medium">Video AI nổi bật</span>
                <p className="mt-2 font-shoulders text-[52px] font-extrabold uppercase leading-[0.9] md:text-[64px]">{v.ten}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-white/75">{v.moTa}</p>
                <button
                  onClick={() => moVideo(v.vimeo)}
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-black transition-transform hover:-translate-y-0.5"
                >
                  Xem video có tiếng <Play className="h-4 w-4 fill-current" />
                </button>
              </div>
              <div className="relative aspect-[9/16] h-[62vh] max-h-[640px] overflow-hidden rounded-[22px] border border-white/20 bg-black shadow-[0_30px_80px_rgba(0,0,0,.7)]">
                <img src={v.anh} alt="" className="absolute inset-0 h-full w-full object-cover" />
                {chay && (
                  <iframe
                    src={`https://player.vimeo.com/video/${v.vimeo}?background=1&autoplay=1&loop=1&muted=1`}
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    allow="autoplay"
                    title={v.ten}
                  />
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: moGoiY }}
            className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/15 bg-black/70 px-4 py-1.5 text-[12px] uppercase tracking-[0.2em] text-white/60"
          >
            Kéo xuống để ghép ảnh thành video
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function AIProduction() {
  const [anhLon, setAnhLon] = useState(null);
  const coTruocSau = TRUOC_SAU.truoc.length >= 4 && TRUOC_SAU.sau.length >= 4;

  return (
    <section id="ai-production" className="flex flex-col items-center border-t border-white/10 pt-24 lg:pt-[110px]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: muot }}
        className="flex flex-col items-center text-center"
      >
        <span className="mb-6 rounded-full border border-white/70 px-5 py-2 font-shoulders text-[15px] font-bold uppercase tracking-[0.08em]">
          {AI_PRODUCTION.nhan}
        </span>
        <h2 className="font-shoulders text-[44px] font-extrabold uppercase leading-[1] sm:text-[60px] lg:text-[72px]">
          {AI_PRODUCTION.tieuDe}
          <br />
          <span className="chu-nhan">{AI_PRODUCTION.tieuDeNhan}</span>
        </h2>
        <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-white/60">{AI_PRODUCTION.moTa}</p>
      </motion.div>

      {coTruocSau && (
        <div className="mt-14 grid w-full grid-cols-1 gap-3 lg:grid-cols-2">
          <HopAnh nhan="Trước khi dùng AI" anh={TRUOC_SAU.truoc} xam onMo={setAnhLon} />
          <HopAnh nhan="Sau khi dùng AI" anh={TRUOC_SAU.sau} chamXanh onMo={setAnhLon} />
        </div>
      )}

      <div className="mt-14 grid w-full grid-cols-1 gap-3 lg:grid-cols-2">
        {BO_ANH_AI.map((b) => (
          <HopAnh key={b.ten} nhan={b.ten} phu={b.moTa} anh={b.anh} onMo={setAnhLon} />
        ))}
      </div>
      <p className="mt-4 text-[13px] text-white/40">Bấm vào ảnh để xem lớn</p>

      {/* video AI Miami Vice */}
      <div className="mt-14 flex w-full flex-col gap-6 rounded-2xl border border-white/5 bg-[#111] p-5 sm:flex-row sm:items-center sm:p-8">
        <div className="sm:max-w-[300px]">
          <span className="chu-nhan text-[15px] font-medium">Video AI</span>
          <p className="mt-1 font-shoulders text-[36px] font-extrabold uppercase leading-none">Miami Vice</p>
          <p className="mt-3 text-[15px] leading-relaxed text-white/60">Phim thương hiệu ngắn cho khu nghỉ dưỡng, mỗi phim chưa tới 15 giây.</p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-3">
          {VIDEO_MIAMI.map((m) => (
            <button
              key={m.wistia}
              onClick={() => moVideo(m)}
              className="group relative overflow-hidden rounded-xl bg-[#1c1c1d]"
              style={{ aspectRatio: "9 / 16" }}
            >
              <Image src={m.anh} alt={m.loai} fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur-sm transition-transform group-hover:scale-110">
                <Play className="h-5 w-5 fill-white text-white" />
              </span>
              <span className="absolute bottom-3 left-3 right-3 text-left text-[14px] font-medium">
                {m.loai.split(" · ")[0]} <span className="text-white/55">· {m.thoiLuong}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnhGhepThanhVideo />

      <AnimatePresence>{anhLon && <XemAnhLon src={anhLon} dong={() => setAnhLon(null)} />}</AnimatePresence>
    </section>
  );
}
