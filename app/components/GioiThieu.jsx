"use client";

// Giới thiệu (mẫu Benjamen): đoạn văn hiện từng chữ, số đếm chạy,
// 3 ảnh gập 3D khi kéo tới, rồi ảnh giữa phóng to thành video.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { GIOI_THIEU } from "../noi-dung";
import { moVideo } from "./XemVideo";
import { CanhRobot, CanhLaptop } from "./Canh3D";

const khungChu = { an: {}, hien: { transition: { staggerChildren: 0.012, delayChildren: 0.15 } } };
const motChu = { an: { opacity: 0, y: 15 }, hien: { opacity: 1, y: 0, transition: { type: "spring", damping: 24, stiffness: 150 } } };

// Tiêu đề kiểu "● Nhãn   đoạn văn hiện từng chữ" dùng lại ở nhiều phần
export function TieuDeDoanVan({ nhan, doanVan }) {
  return (
    <motion.h2
      variants={khungChu}
      initial="an"
      whileInView="hien"
      viewport={{ once: true, margin: "-120px" }}
      className="w-full text-left text-[26px] font-medium leading-[1.35] tracking-[-0.03em] sm:text-[36px] lg:text-[44px] lg:leading-[1.2]"
    >
      <span className="float-left mr-[40px] flex h-[34px] select-none items-center gap-3 sm:mr-[64px] sm:h-[44px] lg:h-[52px]">
        <span className="nen-nhan h-3 w-3 flex-shrink-0 animate-pulse rounded-full" />
        <span className="text-[18px] font-medium tracking-normal sm:text-[22px]">{nhan}</span>
      </span>
      {doanVan.split(" ").map((tu, i) => (
        <span key={i} className="mr-[0.25em] inline-block whitespace-nowrap">
          {[...tu].map((c, j) => (
            <motion.span key={j} variants={motChu} className="inline-block">
              {c}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}

function SoDem({ toi, duoi }) {
  const [so, setSo] = useState(0);
  const [daDem, setDaDem] = useState(false);
  const batDau = () => {
    if (daDem) return;
    setDaDem(true);
    const t0 = performance.now();
    const buoc = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      setSo(Math.round(toi * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(buoc);
    };
    requestAnimationFrame(buoc);
  };
  return (
    <motion.span
      onViewportEnter={batDau}
      viewport={{ once: true }}
      className="chu-nhan min-w-[190px] select-none font-shoulders text-[110px] font-semibold uppercase leading-none tabular-nums md:text-[148px]"
    >
      {so}
      {duoi}
    </motion.span>
  );
}

function NutTron({ chu, href, onClick, sang }) {
  const [hover, setHover] = useState(false);
  const Kieu = href ? "a" : "button";
  return (
    <Kieu
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`pointer-events-auto flex items-center gap-3 rounded-full px-6 py-4 text-[16px] font-semibold transition-shadow duration-300 ${
        sang ? "bg-white text-black shadow-[0_8px_30px_rgba(0,0,0,.35)]" : "nen-nhan text-black"
      }`}
    >
      <span className="relative flex h-6 items-center overflow-hidden">
        <motion.span animate={{ y: hover ? -24 : 0, opacity: hover ? 0 : 1 }} transition={{ duration: 0.35 }}>
          {chu}
        </motion.span>
        <motion.span
          className="absolute inset-0 whitespace-nowrap"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: hover ? 0 : 24, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          {chu}
        </motion.span>
      </span>
      {sang ? <Play className="h-5 w-5 fill-current" /> : <ArrowUpRight className="h-5 w-5" />}
    </Kieu>
  );
}

function BaAnhMayTinh() {
  const khung = useRef(null);
  // tiến trình chạy từ lúc khung ló ở đáy màn hình đến lúc mép trên khung cách đỉnh màn hình 12%,
  // nên khung Showreel mở hết cỡ khi cả khung còn nằm trọn trên màn hình
  const { scrollYProgress } = useScroll({ target: khung, offset: ["start end", "start 0.12"] });
  // riêng việc chạy video: theo cả quãng khung đi qua màn hình
  const { scrollYProgress: quaManHinh } = useScroll({ target: khung, offset: ["start end", "end start"] });

  const gapXoay = useTransform(scrollYProgress, [0, 0.3], [-70, 0]);
  const gapCo = useTransform(scrollYProgress, [0, 0.3], [0.85, 1]);
  const moBen = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.85], [0, 1, 1, 0]);
  const moGiua = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const rongBen = useTransform(scrollYProgress, [0.5, 0.95], ["29%", "0%"]);
  const khoangBen = useTransform(scrollYProgress, [0.5, 0.95], [16, 0]);
  const rongGiua = useTransform(scrollYProgress, [0.5, 0.95], ["39%", "100%"]);
  const caoGiua = useTransform(scrollYProgress, [0.5, 0.95], [320, 640]);
  const boGoc = useTransform(scrollYProgress, [0.5, 0.95], [16, 24]);
  const moVideoNen = useTransform(scrollYProgress, [0.6, 0.92], [0, 1]);

  const [chayVideo, setChayVideo] = useState(false);
  useMotionValueEvent(quaManHinh, "change", (v) => setChayVideo(scrollYProgress.get() > 0.55 && v < 0.95));

  const the = "relative flex-shrink-0 overflow-hidden border border-white/10 bg-[#111]";

  return (
    <div ref={khung} className="relative w-full select-none" style={{ perspective: 1200 }}>
      <div className="flex h-[640px] w-full items-start justify-start overflow-visible">
        <motion.div
          style={{ width: rongBen, opacity: moBen, marginRight: khoangBen, rotateX: gapXoay, scale: gapCo, transformOrigin: "top center" }}
          className={`${the} h-[320px] rounded-2xl`}
        >
          <CanhRobot nhan="AI Video" />
        </motion.div>

        <motion.div
          style={{ width: rongGiua, height: caoGiua, borderRadius: boGoc, rotateX: gapXoay, scale: gapCo, opacity: moGiua, transformOrigin: "top center" }}
          className={`${the} z-20`}
        >
          <Image src={GIOI_THIEU.anhGiua} alt="Nguyễn Tiến Đạt" fill sizes="1090px" className="object-cover" style={{ objectPosition: "50% 40%" }} />
          {/* video nằm đè lên ảnh; nếu video chưa tải được thì vẫn thấy ảnh */}
          {/* ảnh mờ tối đi, video dọc hiện thành khung điện thoại ở giữa */}
          <motion.div style={{ opacity: moVideoNen }} className="absolute inset-0 z-10 bg-black/55 backdrop-blur-md">
            <div className="absolute left-[8%] top-1/2 hidden max-w-[34%] -translate-y-1/2 md:block">
              <p className="font-shoulders text-[64px] font-extrabold uppercase leading-[0.9]">
                Show<span className="chu-nhan">reel</span>
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-white/70">Một vài video mình đã dựng gần đây.</p>
              <div className="pointer-events-auto mt-6 inline-block">
                <NutTron sang chu={GIOI_THIEU.nutGiua} onClick={() => moVideo(GIOI_THIEU.videoGiua)} />
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 aspect-[9/16] h-[88%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22px] border border-white/20 bg-black shadow-[0_30px_80px_rgba(0,0,0,.7)] md:left-[66%]">
              <img src={GIOI_THIEU.anhVideoGiua} alt="" className="absolute inset-0 h-full w-full object-cover" />
              {chayVideo && (
                <video
                  src={GIOI_THIEU.videoGiua.nen}
                  poster={GIOI_THIEU.anhVideoGiua}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ width: rongBen, opacity: moBen, marginLeft: khoangBen, rotateX: gapXoay, scale: gapCo, transformOrigin: "top center" }}
          className={`${the} h-[320px] rounded-2xl`}
        >
          <CanhLaptop nhan="Website" />
        </motion.div>
      </div>
      <div className="mt-6 flex w-full justify-end">
        <NutTron chu={GIOI_THIEU.nutDuoi} href="#lien-he" />
      </div>
    </div>
  );
}

function BaAnhDienThoai() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="relative h-[200px] overflow-hidden rounded-2xl border border-white/10 sm:h-[300px]">
          <CanhRobot nhan="AI Video" />
        </div>
        <div className="relative h-[200px] overflow-hidden rounded-2xl border border-white/10 sm:h-[300px]">
          <CanhLaptop nhan="Website" />
        </div>
      </div>
      <div className="relative h-[340px] overflow-hidden rounded-2xl border border-white/10 sm:h-[460px]">
        <Image src={GIOI_THIEU.anhGiua} alt="Nguyễn Tiến Đạt" fill sizes="100vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-center pb-6">
          <NutTron sang chu={GIOI_THIEU.nutGiua} onClick={() => moVideo(GIOI_THIEU.videoGiua)} />
        </div>
      </div>
      <div className="flex justify-center pt-2">
        <NutTron chu={GIOI_THIEU.nutDuoi} href="#lien-he" />
      </div>
    </div>
  );
}

export default function GioiThieu() {
  const [mayTinh, setMayTinh] = useState(true);
  useEffect(() => {
    const kt = () => setMayTinh(window.innerWidth >= 1024);
    kt();
    window.addEventListener("resize", kt);
    return () => window.removeEventListener("resize", kt);
  }, []);

  return (
    <section id="gioi-thieu" className="flex flex-col items-start gap-16 border-t border-white/10 pb-24 pt-20">
      <TieuDeDoanVan nhan="Giới thiệu" doanVan={GIOI_THIEU.doanVan} />

      <div className="flex w-full max-w-[940px] flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
        <SoDem toi={GIOI_THIEU.soLon} duoi={GIOI_THIEU.soLonDuoi} />
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px] text-[18px] font-medium leading-normal text-white/75 md:text-[22px]"
        >
          {GIOI_THIEU.moTaSo}
        </motion.p>
      </div>

      {mayTinh ? <BaAnhMayTinh /> : <BaAnhDienThoai />}
    </section>
  );
}
