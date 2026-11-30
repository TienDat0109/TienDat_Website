"use client";

// Cuối trang (mẫu Benjamen "Footer"): menu, chữ TIẾN ĐẠT rất to hiện từng chữ cái,
// dòng bản quyền và nút lên đầu trang.

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { THONG_TIN, MUC_MENU, MANG_XA_HOI } from "../noi-dung";

const khung = { an: { opacity: 0 }, hien: { opacity: 1, transition: { staggerChildren: 0.04 } } };
const chuCai = {
  an: { opacity: 0, y: 50, scale: 0.9 },
  hien: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", damping: 18, stiffness: 120 } },
};

function Chu({ tu, className }) {
  return (
    <span className={`flex ${className}`}>
      {[...tu].map((c, i) => (
        <motion.span key={i} variants={chuCai} className="inline-block">
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export default function CuoiTrang() {
  return (
    <footer className="flex flex-col items-center gap-10 border-t border-white/10 pb-6 pt-16">
      <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {MUC_MENU.map((m) => (
          <a key={m.id} href={`#${m.id}`} className="text-[16px] text-white/60 transition-colors hover:text-white sm:text-[17px]">
            {m.nhan}
          </a>
        ))}
      </nav>

      <motion.div
        initial="an"
        whileInView="hien"
        viewport={{ once: false, amount: 0.2 }}
        variants={khung}
        className="flex w-full select-none flex-col items-center justify-center font-shoulders font-black uppercase leading-[0.95] md:flex-row md:gap-[3vw]"
        aria-label={THONG_TIN.ten}
      >
        <Chu tu={THONG_TIN.tenDong1} className="pt-[0.12em] text-[30vw] text-white/80 md:text-[min(15vw,200px)]" />
        <Chu tu={THONG_TIN.tenDong2} className="chu-nhan pb-[0.1em] pt-[0.12em] text-[30vw] md:text-[min(15vw,200px)]" />
      </motion.div>

      <div className="flex w-full flex-col items-center justify-between gap-5 border-t border-white/10 py-5 md:flex-row">
        <span className="text-center text-[15px] text-white/55">
          © {new Date().getFullYear()} {THONG_TIN.ten}. Mọi quyền được bảo lưu.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
          {MANG_XA_HOI.map((m) => (
            <a
              key={m.ten}
              href={m.link}
              target="_blank"
              rel="noreferrer"
              className="text-[14px] text-white/55 transition-colors hover:text-white"
            >
              {m.ten}
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-4 py-2 text-[14px] transition-colors hover:bg-white hover:text-black"
          >
            Lên đầu trang <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
