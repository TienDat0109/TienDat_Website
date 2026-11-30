"use client";

// Đầu trang: bên trái là lời chào + tên (mẫu Benjamen),
// bên phải là chùm bong bóng sản phẩm (mẫu Bubble), rê chuột vào thì bong bóng dạt ra.

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { THONG_TIN, BONG_BONG, CHU_HAI_BEN } from "../noi-dung";

// Vị trí bong bóng trong khung 480x480 (giữ nguyên bố cục của mẫu Bubble)
const VI_TRI = [
  { x: 162, y: 162, size: 115, z: 40, delay: 0 },
  { x: 202, y: 7, size: 105, z: 12, delay: 0.5 },
  { x: 319, y: 149, size: 112, z: 28, delay: 0.3 },
  { x: 292, y: 277, size: 105, z: 22, delay: 1.0 },
  { x: 64, y: 64, size: 92, z: 16, delay: 1.2 },
  { x: 292, y: 52, size: 95, z: 18, delay: 0.8 },
  { x: 17, y: 182, size: 95, z: 25, delay: 1.5 },
  { x: 50, y: 285, size: 90, z: 24, delay: 1.9 },
  { x: 182, y: 312, size: 96, z: 26, delay: 0.7 },
  { x: 125, y: 375, size: 90, z: 32, delay: 1.4 },
  { x: 106, y: 131, size: 88, z: 34, delay: 0.9 },
  { x: 236, y: 191, size: 88, z: 33, delay: 1.6 },
  { x: 180, y: 80, size: 80, z: 8, delay: 2.5 },
  { x: 347, y: 7, size: 65, z: 6, delay: 2.2 },
  { x: 46, y: 36, size: 48, z: 5, delay: 1.1 },
  { x: 409, y: 124, size: 52, z: 29, delay: 1.8 },
  { x: 1, y: 266, size: 48, z: 27, delay: 2.0 },
  { x: 392, y: 262, size: 55, z: 21, delay: 0.6 },
  { x: 61, y: 381, size: 58, z: 23, delay: 1.3 },
  { x: 306, y: 381, size: 58, z: 20, delay: 0.9 },
  { x: 157, y: -8, size: 46, z: 4, delay: 2.1 },
  { x: 413, y: 63, size: 44, z: 7, delay: 0.4 },
  { x: 84, y: 444, size: 52, z: 15, delay: 1.7 },
  { x: 253, y: 443, size: 54, z: 14, delay: 2.3 },
];

// Lớp phản chiếu ánh sáng cho bong bóng giống thật
function LopBong() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-full border-[3px] border-white/15"
        style={{ boxShadow: "inset 0 0 8px rgba(255,255,255,.45), inset 0 0 14px rgba(255,255,255,.2)" }}
      />
      <div
        className="pointer-events-none absolute left-[12%] right-[12%] top-[2%] z-20 h-[24%] rounded-[50%] opacity-40 blur-[2px]"
        style={{ background: "linear-gradient(to bottom, rgba(255,255,255,.85), rgba(255,255,255,.15) 60%, transparent)" }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[8%] z-30 h-[14%] w-[34%] -translate-x-1/2 rounded-full opacity-60 blur-[1.5px]"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,.8), rgba(255,255,255,.3) 40%, transparent 80%)" }}
      />
      <div
        className="pointer-events-none absolute left-[16%] top-[34%] z-30 h-[18%] w-[18%] rounded-full opacity-80 blur-[1.5px]"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,.85), rgba(255,255,255,.15) 50%, transparent)" }}
      />
      <div
        className="pointer-events-none absolute bottom-[2%] left-[10%] right-[10%] z-20 h-[16%] rounded-[50%] opacity-60 blur-[1.2px]"
        style={{ background: "linear-gradient(to top, rgba(255,255,255,.35), rgba(255,255,255,.1) 50%, transparent)" }}
      />
      <div className="pointer-events-none absolute inset-0 z-30 rounded-full border border-white/25" />
    </>
  );
}

function ChumBongBong() {
  const khung = useRef(null);
  const [chuot, setChuot] = useState({ x: -9999, y: -9999 });
  const [tiLe, setTiLe] = useState(1);

  // Thu nhỏ cả chùm cho vừa khung chứa
  useEffect(() => {
    const capNhat = () => {
      const w = khung.current?.parentElement?.clientWidth || 480;
      setTiLe(Math.min(1.08, w / 500));
    };
    capNhat();
    window.addEventListener("resize", capNhat);
    return () => window.removeEventListener("resize", capNhat);
  }, []);

  const diChuot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    // đổi về hệ toạ độ 480x480 gốc
    setChuot({ x: (e.clientX - r.left) / tiLe, y: (e.clientY - r.top) / tiLe });
  };

  return (
    <div className="relative flex w-full items-center justify-center" style={{ height: 500 * tiLe }}>
      <div
        ref={khung}
        className="absolute"
        style={{ width: 480, height: 480, transform: `scale(${tiLe})`, transformOrigin: "center center" }}
        onPointerMove={diChuot}
        onPointerLeave={() => setChuot({ x: -9999, y: -9999 })}
      >
        {/* quầng sáng phía sau */}
        <div
          className="pointer-events-none absolute inset-[-10%] rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(247,89,129,.22), rgba(240,194,85,.08) 45%, transparent 70%)" }}
        />
        {VI_TRI.map((b, i) => {
          const noiDung = BONG_BONG[i % BONG_BONG.length];
          const tamX = b.x + b.size / 2;
          const tamY = b.y + b.size / 2;
          let dayX = 0;
          let dayY = 0;
          if (chuot.x !== -9999) {
            const dx = tamX - chuot.x;
            const dy = tamY - chuot.y;
            const kc = Math.sqrt(dx * dx + dy * dy);
            if (kc < 210 && kc > 0) {
              const luc = Math.pow((210 - kc) / 210, 1.2) * 140;
              dayX = (dx / kc) * luc;
              dayY = (dy / kc) * luc;
            }
          }
          const cx = tamX - 240;
          const cy = tamY - 240;
          const d = Math.sqrt(cx * cx + cy * cy) || 1;

          return (
            <motion.div
              key={i}
              className="absolute cursor-pointer"
              style={{ left: b.x, top: b.y, width: b.size, height: b.size, zIndex: b.z }}
              initial={{ x: (cx / d) * 550, y: (cy / d) * 550, scale: 0.1, opacity: 0 }}
              animate={{ x: dayX, y: dayY, scale: 1, opacity: 1 }}
              transition={{
                x: { type: "spring", stiffness: 85, damping: 16, mass: 0.7 },
                y: { type: "spring", stiffness: 85, damping: 16, mass: 0.7 },
                opacity: { duration: 0.7, delay: b.delay * 0.12 },
                scale: { type: "spring", stiffness: 220, damping: 22 },
              }}
              whileHover={{ scale: 1.16, zIndex: 999 }}
            >
              <motion.div
                className="h-full w-full"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: b.delay }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-full border border-white/25 shadow-[0_15px_30px_rgba(0,0,0,.65)]">
                  <div className="absolute inset-0 z-10 overflow-hidden rounded-full bg-[#111]">
                    {noiDung.video ? (
                      <video
                        src={noiDung.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="pointer-events-none h-full w-full scale-[1.12] object-cover"
                      />
                    ) : (
                      <img
                        src={noiDung.anh}
                        alt=""
                        draggable={false}
                        className="pointer-events-none h-full w-full scale-[1.12] object-cover"
                      />
                    )}
                  </div>
                  <LopBong />
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const hienDan = {
  an: { opacity: 0, y: 16 },
  hien: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function DauTrang() {
  const [diChuotNut, setDiChuotNut] = useState(false);

  return (
    <section id="trang-chu" className="flex flex-col gap-14 pb-10 pt-[96px] lg:pt-[72px]">
      <div className="flex w-full flex-col items-center gap-10 xl:flex-row xl:gap-6">
        {/* ----- Bên trái: lời chào và tên ----- */}
        <motion.div
          initial="an"
          animate="hien"
          variants={{ hien: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="flex w-full flex-shrink-0 flex-col items-start xl:w-[500px]"
        >
          <motion.div variants={hienDan} className="mb-1 flex items-center gap-2">
            <span className="text-[20px]">👋</span>
            <span className="text-[18px] font-medium text-white/85">{THONG_TIN.loiChao}</span>
          </motion.div>

          {/* chữ tiếng Việt có dấu trên (Ế) và dấu dưới (Ạ) nên chừa khoảng trên dưới */}
          <motion.h1
            variants={hienDan}
            className="font-shoulders text-[96px] font-extrabold uppercase leading-[1] tracking-[1px] sm:text-[132px]"
          >
            <span className="block pt-[0.14em]">{THONG_TIN.tenDong1}</span>
            <span className="chu-nhan -mt-[0.12em] block pb-[0.12em]">{THONG_TIN.tenDong2}</span>
          </motion.h1>

          <motion.p variants={hienDan} className="mt-6 max-w-[480px] text-[18px] font-medium leading-[1.6] text-white/80">
            {THONG_TIN.gioiThieuNgan}
          </motion.p>

          <motion.div variants={hienDan} className="mb-6 mt-6 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#11b880] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#11b880]" />
            </span>
            <span className="text-[14px] font-semibold">{THONG_TIN.trangThai}</span>
          </motion.div>

          <motion.a
            variants={hienDan}
            href="#lien-he"
            onMouseEnter={() => setDiChuotNut(true)}
            onMouseLeave={() => setDiChuotNut(false)}
            className="nen-nhan flex items-center gap-3 rounded-full px-6 py-4 text-[16px] font-semibold text-black"
          >
            <span className="relative flex h-6 items-center overflow-hidden">
              <motion.span animate={{ y: diChuotNut ? -24 : 0, opacity: diChuotNut ? 0 : 1 }} transition={{ duration: 0.35 }}>
                {THONG_TIN.nutLienHe}
              </motion.span>
              <motion.span
                className="absolute inset-0"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: diChuotNut ? 0 : 24, opacity: diChuotNut ? 1 : 0 }}
                transition={{ duration: 0.35 }}
              >
                {THONG_TIN.nutLienHe}
              </motion.span>
            </span>
            <motion.span
              animate={diChuotNut ? { x: [0, 18, -18, 0], y: [0, -18, 18, 0], opacity: [1, 0, 0, 1] } : { x: 0, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <ArrowUpRight className="h-5 w-5" />
            </motion.span>
          </motion.a>

          <motion.div variants={hienDan} className="mt-14 flex w-full max-w-[420px] flex-col gap-5">
            <div className="h-px w-full bg-white/10" />
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-[17px] w-[17px] fill-[#eab208] stroke-[#eab208]" />
                ))}
              </div>
              <span className="text-[15px] text-white/75">{THONG_TIN.danhGia}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ----- Bên phải: chùm bong bóng ----- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex w-full flex-col items-center xl:w-[566px]"
        >
          <ChumBongBong />
          <div className="mt-2 flex w-full max-w-[520px] items-start justify-between gap-6 font-shoulders text-[15px] font-bold uppercase tracking-[0.08em] text-white/35">
            <div className="flex flex-col gap-1.5">
              {CHU_HAI_BEN.trai.map((c) => (
                <span key={c} className="transition-colors duration-300 hover:text-white/80">
                  {c}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-1.5 text-right">
              {CHU_HAI_BEN.phai.map((c) => (
                <span key={c} className="transition-colors duration-300 hover:text-white/80">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex w-full max-w-[420px] flex-col items-end gap-5 self-end">
            <div className="h-px w-full bg-white/10" />
            <span className="text-[15px] text-white/75">{THONG_TIN.soLieuPhai}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
