"use client";

// Cách làm việc (mẫu Viraclip "How it works"): 3 thẻ bước, thẻ đang chọn có viền
// chạy màu, tự chuyển bước mỗi 4 giây (dừng khi rê chuột vào).

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CACH_LAM_VIEC } from "../noi-dung";

const muot = [0.16, 1, 0.3, 1];

export default function CachLamViec() {
  const [dang, setDang] = useState(0);
  const [dung, setDung] = useState(false);
  const buoc = CACH_LAM_VIEC.buoc;

  useEffect(() => {
    if (dung) return;
    const t = setInterval(() => setDang((d) => (d + 1) % buoc.length), 4000);
    return () => clearInterval(t);
  }, [dung, buoc.length]);

  return (
    <section id="cach-lam-viec" className="flex flex-col items-center gap-12 border-t border-white/10 py-24 lg:gap-16 lg:py-[110px]">
      <style>{`
        @property --goc-vien { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes xoay-vien { to { --goc-vien: 360deg; } }
        .the-buoc.dang-chon {
          border-color: transparent;
          background: linear-gradient(#000, #000) padding-box,
            conic-gradient(from var(--goc-vien), var(--nhan-1), var(--nhan-2) 50%, var(--nhan-1)) border-box;
          animation: xoay-vien 4s linear infinite;
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: muot }}
        className="flex max-w-[760px] flex-col items-center gap-3 text-center"
      >
        <span className="chu-nhan text-[18px] font-medium">{CACH_LAM_VIEC.nhan}</span>
        <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[52px]">{CACH_LAM_VIEC.tieuDe}</h2>
        <p className="max-w-[600px] text-[17px] leading-relaxed text-white/65">{CACH_LAM_VIEC.moTa}</p>
      </motion.div>

      <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-stretch">
        {buoc.map((b, i) => {
          const chon = i === dang;
          return (
            <motion.div
              key={b.ten}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: muot }}
              onMouseEnter={() => {
                setDung(true);
                setDang(i);
              }}
              onMouseLeave={() => setDung(false)}
              onClick={() => setDang(i)}
              className={`the-buoc relative flex min-h-[300px] flex-1 cursor-pointer flex-col justify-between gap-14 overflow-hidden rounded-[20px] border-[1.5px] border-white/20 bg-black p-7 transition-transform duration-300 hover:-translate-y-1 ${
                chon ? "dang-chon" : ""
              }`}
            >
              <span
                className={`relative z-10 self-start rounded-full border px-4 py-2 text-[14px] font-semibold uppercase tracking-wide ${
                  chon ? "border-[var(--nhan-2)]" : "border-white/20"
                }`}
              >
                <span className={chon ? "chu-nhan" : ""}>Bước {String(i + 1).padStart(2, "0")}</span>
              </span>

              {chon && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 0.08, scale: 1 }}
                  className="chu-nhan pointer-events-none absolute -top-3 right-3 select-none text-[170px] font-semibold leading-none tracking-[-6px]"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
              )}

              <div className="relative z-10 flex flex-col gap-3">
                <motion.h3
                  key={`t-${i}-${chon}`}
                  initial={chon ? { opacity: 0, x: -24 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: muot }}
                  className={`text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[30px] ${chon ? "chu-nhan" : ""}`}
                >
                  {b.ten}
                </motion.h3>
                <p className="text-[16px] leading-[1.6] text-white/70">{b.moTa}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
