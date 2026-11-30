"use client";

// Câu hỏi thường gặp (mẫu Viraclip "FAQs"): bấm câu hỏi để mở câu trả lời,
// mỗi lúc chỉ mở 1 câu.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Mail } from "lucide-react";
import { CAU_HOI, LIEN_HE } from "../noi-dung";

const muot = [0.22, 1, 0.36, 1];

export default function CauHoi() {
  const [mo, setMo] = useState(0);

  return (
    <section id="cau-hoi" className="flex flex-col border-t border-white/10 py-24 lg:py-[110px]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mb-14 flex w-full flex-col gap-5 lg:mb-[72px] lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="flex flex-col gap-3">
          <span className="chu-nhan text-[18px] font-medium">{CAU_HOI.nhan}</span>
          <h2 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[52px]">
            {CAU_HOI.tieuDe}
            <br />
            {CAU_HOI.tieuDe2}
          </h2>
        </div>
        <p className="max-w-[420px] text-[17px] leading-relaxed text-white/65">{CAU_HOI.moTa}</p>
      </motion.div>

      <motion.div
        initial="an"
        whileInView="hien"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hien: { transition: { staggerChildren: 0.08 } } }}
        className="flex w-full flex-col gap-4"
      >
        {CAU_HOI.danhSach.map((c, i) => {
          const dangMo = mo === i;
          return (
            <motion.div
              key={c.hoi}
              variants={{ an: { opacity: 0, y: 40 }, hien: { opacity: 1, y: 0, transition: { duration: 0.55, ease: muot } } }}
              onClick={() => setMo(dangMo ? null : i)}
              className={`w-full cursor-pointer overflow-hidden rounded-[20px] border transition-colors duration-300 ${
                dangMo
                  ? "border-transparent shadow-[0_12px_32px_rgba(0,0,0,.5),0_0_20px_rgba(247,89,129,.12)]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
              style={
                dangMo
                  ? {
                      background:
                        "linear-gradient(#0c0d0d,#0c0d0d) padding-box, linear-gradient(267deg, var(--nhan-1), var(--nhan-2) 115%) border-box",
                    }
                  : undefined
              }
            >
              <div className="flex select-none items-center gap-5 px-6 py-5 sm:px-8 sm:py-6">
                <span
                  className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border transition-colors ${
                    dangMo ? "border-[var(--nhan-1)] text-[var(--nhan-1)]" : "border-white/30"
                  }`}
                >
                  {dangMo ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
                <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] sm:text-[24px]">{c.hoi}</h3>
              </div>
              <AnimatePresence initial={false}>
                {dangMo && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <p className="max-w-[860px] px-6 pb-7 text-[16px] leading-[1.65] text-white/70 sm:pl-[84px] sm:pr-8 sm:text-[17px]">{c.dap}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-14 flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="grid h-[52px] w-[52px] place-items-center rounded-full border border-[var(--nhan-2)]/40 bg-[var(--nhan-2)]/10 text-[var(--nhan-2)]">
            <Mail className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-[13px] text-white/50">Email</span>
            <a href={`mailto:${LIEN_HE.email}`} className="chu-nhan text-[18px] font-semibold">
              {LIEN_HE.email}
            </a>
          </div>
        </div>
        <a href="#lien-he" className="nen-nhan rounded-full px-7 py-4 text-[16px] font-semibold text-black">
          Hỏi mình trực tiếp ↗
        </a>
      </div>
    </section>
  );
}
