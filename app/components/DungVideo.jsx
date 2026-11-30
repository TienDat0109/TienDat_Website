"use client";

// Dựng video (mẫu Viraclip): vòng 3D các thẻ video tự xoay, kéo chuột để xoay,
// bên dưới là các video nổi bật (bấm để xem) và 2 hàng video dọc chạy ngang
// (2 hàng này chỉ hiện khi có từ 6 video dọc trở lên trong noi-dung.js).

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { VIDEO_NOI_BAT, VIDEO_DOC, VONG_VIDEO, TIKTOK } from "../noi-dung";
import { moVideo } from "./XemVideo";

const SO_THE = 10;
const TOC_DO = 6; // độ mỗi giây
const muot = [0.16, 1, 0.3, 1];

function VongVideo() {
  const san = useRef(null);
  const ray = useRef(null);
  const the = useRef([]);
  const goc = useRef(0);
  const banKinh = useRef(520);
  const keo = useRef({ dang: false, x0: 0, goc0: 0, vx: 0, xTruoc: 0, tTruoc: 0, daKeo: false });
  const nghieng = useRef({ x: 0, y: 0, mx: 0, my: 0 });
  const [dangKeo, setDangKeo] = useState(false);

  const buoc = 360 / SO_THE;
  const danhSach = Array.from({ length: SO_THE }, (_, i) => VONG_VIDEO[i % VONG_VIDEO.length]);

  useEffect(() => {
    const doBanKinh = () => {
      const w = window.innerWidth;
      banKinh.current = w < 640 ? 260 : w < 1024 ? 400 : w < 1440 ? 480 : 560;
    };
    doBanKinh();
    window.addEventListener("resize", doBanKinh);

    const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let tTruoc = null;

    const ve = () => {
      const n = nghieng.current;
      n.x += (n.mx - n.x) * 0.08;
      n.y += (n.my - n.y) * 0.08;
      if (ray.current) ray.current.style.transform = `rotateX(${n.x.toFixed(2)}deg) rotateY(${(n.y * 0.4).toFixed(2)}deg)`;
      the.current.forEach((el, i) => {
        if (!el) return;
        const g = buoc * i + goc.current;
        const r = (g * Math.PI) / 180;
        const x = Math.sin(r) * banKinh.current;
        const z = Math.cos(r) * banKinh.current - banKinh.current;
        const truoc = (Math.cos(r) + 1) / 2; // 0 sau lưng, 1 phía trước
        el.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-g).toFixed(1)}deg) scale(${(0.5 + truoc * 0.85).toFixed(3)})`;
        el.style.opacity = (0.25 + truoc * 0.75).toFixed(2);
        el.style.filter = truoc < 0.9 ? `blur(${((1 - truoc) * 3).toFixed(1)}px)` : "none";
        el.style.zIndex = String(Math.round(truoc * 1000));
      });
    };

    const chay = (t) => {
      if (tTruoc == null) tTruoc = t;
      const dt = Math.min((t - tTruoc) / 1000, 0.05);
      tTruoc = t;
      const k = keo.current;
      if (!k.dang) {
        if (Math.abs(k.vx) > 0.1) {
          goc.current += k.vx * dt;
          k.vx *= 0.92;
        } else if (!giamChuyenDong) {
          goc.current = (goc.current - TOC_DO * dt) % 360;
        }
      }
      ve();
      raf = requestAnimationFrame(chay);
    };
    ve();
    raf = requestAnimationFrame(chay);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", doBanKinh);
    };
  }, [buoc]);

  const xuong = (e) => {
    const k = keo.current;
    Object.assign(k, { dang: true, x0: e.clientX, goc0: goc.current, vx: 0, xTruoc: e.clientX, tTruoc: performance.now(), daKeo: false });
    setDangKeo(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const di = (e) => {
    if (san.current) {
      const r = san.current.getBoundingClientRect();
      nghieng.current.mx = (((e.clientY - r.top) / r.height) * 2 - 1) * -8;
      nghieng.current.my = (((e.clientX - r.left) / r.width) * 2 - 1) * 8;
    }
    const k = keo.current;
    if (!k.dang) return;
    const bay = performance.now();
    const dx = e.clientX - k.x0;
    if (Math.abs(dx) > 5) k.daKeo = true;
    goc.current = k.goc0 + dx * 0.28;
    const dt = bay - k.tTruoc;
    if (dt > 0) k.vx = ((e.clientX - k.xTruoc) / dt) * 18;
    k.xTruoc = e.clientX;
    k.tTruoc = bay;
  };
  const len = (e) => {
    keo.current.dang = false;
    setDangKeo(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  // bấm vào thẻ (không phải kéo) thì mở video
  const bamThe = (v) => {
    if (!keo.current.daKeo) moVideo(v);
  };

  return (
    <div className="relative w-full overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(247,89,129,.18), transparent 60%), radial-gradient(ellipse 40% 30% at 50% 50%, rgba(240,194,85,.14), transparent 65%)",
        }}
      />
      <div
        ref={san}
        onPointerDown={xuong}
        onPointerMove={di}
        onPointerUp={len}
        onPointerLeave={() => {
          nghieng.current.mx = 0;
          nghieng.current.my = 0;
        }}
        className={`relative h-[360px] select-none sm:h-[440px] ${dangKeo ? "cursor-grabbing" : "cursor-grab"}`}
        style={{ perspective: 1500, touchAction: "pan-y" }}
      >
        <div ref={ray} className="absolute left-1/2 top-0 h-full w-0" style={{ transformStyle: "preserve-3d" }}>
          {danhSach.map((v, i) => (
            <div
              key={i}
              ref={(el) => (the.current[i] = el)}
              onClick={() => bamThe(v)}
              className="absolute left-0 top-1/2 -ml-[75px] -mt-[105px] h-[210px] w-[150px] sm:-ml-[100px] sm:-mt-[140px] sm:h-[280px] sm:w-[200px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-[18px] border border-white/15 shadow-[0_20px_35px_-10px_rgba(0,0,0,.6)]">
                <Image src={v.anh} alt={v.ten} fill sizes="200px" className="pointer-events-none object-cover" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm">
                  <Play className="h-4 w-4 fill-white text-white" />
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-shoulders text-[20px] font-extrabold uppercase leading-none">{v.ten}</p>
                  <p className="mt-1 text-[11px] text-white/70">{v.loai}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 text-center text-[13px] text-white/40">Kéo để xoay, bấm vào thẻ để xem video</p>
    </div>
  );
}

function TheVideoNoiBat({ v, i }) {
  return (
    <motion.button
      onClick={() => moVideo(v)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: muot }}
      className="group flex w-full flex-col items-start text-left"
    >
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/10" style={{ aspectRatio: "4 / 5" }}>
        <Image
          src={v.anh}
          alt={v.ten}
          fill
          sizes="(min-width:1024px) 360px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:rotate-1 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/5" />
        <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110">
          <Play className="h-5 w-5 fill-current" />
        </span>
      </div>
      <h3 className="mt-5 font-shoulders text-[28px] font-extrabold uppercase leading-none">
        {v.ten}
      </h3>
      <p className="mt-2 text-[15px] text-white/65">
        {v.loai} <span className="text-white/40">· {v.thoiLuong}</span>
      </p>
    </motion.button>
  );
}

function HaiHangVideoDoc() {
  const nua = Math.ceil(VIDEO_DOC.length / 2);
  const hang = [VIDEO_DOC.slice(0, nua), VIDEO_DOC.slice(nua)];
  return (
    <div className="relative mt-20 flex w-full flex-col gap-5 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[#050608] to-transparent" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[#050608] to-transparent" />
      {hang.map((h, k) => (
        <motion.div
          key={k}
          className="flex w-max gap-5"
          animate={{ x: k === 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 45 }}
        >
          {[...h, ...h].map((v, i) => (
            <div key={i} className="relative h-[400px] w-[225px] flex-shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <video src={v.video} autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
              <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[12px] backdrop-blur">{v.loai}</span>
              <p className="absolute bottom-4 left-4 right-4 text-[16px] font-medium">{v.ten}</p>
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

// Video TikTok thật, dùng trình phát chính thức của TikTok.
// Chỉ tải trình phát khi kéo tới gần, để trang mở nhanh.
function VideoTikTok() {
  const [hien, setHien] = useState(false);
  return (
    <motion.div
      onViewportEnter={() => setHien(true)}
      viewport={{ once: true, margin: "300px" }}
      className="mt-24 flex w-full flex-col items-start"
    >
      <div className="mb-8 flex w-full flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="chu-nhan text-[16px] font-medium">TikTok {TIKTOK.tenKenh}</span>
          <h3 className="mt-1 font-shoulders text-[42px] font-extrabold uppercase leading-none sm:text-[52px]">{TIKTOK.tieuDe}</h3>
        </div>
        <p className="text-[15px] text-white/55">{TIKTOK.moTa}</p>
      </div>
      <div className="grid w-full grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TIKTOK.ma.map((ma) => (
          <div key={ma} className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#111]" style={{ aspectRatio: "9 / 16" }}>
            {hien ? (
              <iframe
                src={`https://www.tiktok.com/player/v1/${ma}?music_info=1&description=1&rel=0`}
                className="absolute inset-0 h-full w-full"
                allow="fullscreen; encrypted-media"
                allowFullScreen
                title="Video TikTok"
              />
            ) : (
              <div className="absolute inset-0 animate-pulse bg-white/5" />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function DungVideo() {
  return (
    <section id="dung-video" className="flex flex-col items-center border-t border-white/10 py-24 lg:py-[110px]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: muot }}
        className="flex max-w-[820px] flex-col items-center gap-3 text-center"
      >
        <span className="chu-nhan text-[18px] font-medium">Dựng video</span>
        <h2 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[52px]">
          Từ cảnh quay thô <br className="hidden sm:block" />
          thành <span className="chu-nhan">câu chuyện</span> người ta xem hết
        </h2>
        <p className="max-w-[600px] text-[17px] leading-relaxed text-white/65">
          Video ngắn mạng xã hội, phim thương hiệu, video AI. Nhịp cắt, màu sắc, âm thanh, phụ đề, làm trọn gói.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: muot }}
        className="mt-10 w-full"
      >
        <VongVideo />
      </motion.div>

      <div className="mt-16 grid w-full grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {VIDEO_NOI_BAT.map((v, i) => (
          <TheVideoNoiBat key={v.ten} v={v} i={i} />
        ))}
      </div>

      <VideoTikTok />

      {VIDEO_DOC.length >= 6 && <HaiHangVideoDoc />}
    </section>
  );
}
