"use client";

// Chuyên môn (mẫu Benjamen): 6 thẻ, rê chuột vào thẻ nào thì thẻ đó
// chuyển sang nền ảnh tối và hiện mô tả.

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clapperboard, Film, Sparkles, ImagePlus, LayoutTemplate, MonitorSmartphone } from "lucide-react";

// Thêm biểu tượng mới: import ở dòng trên rồi thêm vào danh sách này
const BieuTuong = { Clapperboard, Film, Sparkles, ImagePlus, LayoutTemplate, MonitorSmartphone };
import { CHUYEN_MON } from "../noi-dung";

const muot = [0.16, 1, 0.3, 1];

export default function ChuyenMon() {
  const [dangChon, setDangChon] = useState(1);

  return (
    <section id="chuyen-mon" className="flex flex-col items-start border-t border-white/10 py-24 lg:py-[110px]">
      <div className="mb-12 flex w-full items-end justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: muot }}
          className="font-shoulders text-[48px] font-extrabold uppercase leading-none tracking-[0.5px] sm:text-[58px] lg:text-[68px]"
        >
          Chuyên <span className="chu-nhan">môn</span>
        </motion.h2>
        <p className="hidden max-w-[300px] text-right text-[15px] leading-relaxed text-white/55 sm:block">
          Ba mảng chính: dựng video, AI production và website.
        </p>
      </div>

      <motion.div
        initial="an"
        whileInView="hien"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hien: { transition: { staggerChildren: 0.1 } } }}
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {CHUYEN_MON.map((m, i) => {
          const chon = dangChon === i;
          const Icon = BieuTuong[m.bieuTuong] || BieuTuong.Sparkles;
          return (
            <motion.div
              key={m.ten}
              variants={{ an: { opacity: 0, y: 40 }, hien: { opacity: 1, y: 0, transition: { duration: 0.8, ease: muot } } }}
              onMouseEnter={() => setDangChon(i)}
              onClick={() => setDangChon(i)}
              className="relative flex h-[420px] w-full cursor-pointer select-none flex-col items-start overflow-hidden rounded-2xl border border-white/10 bg-[#0f1013] p-6"
            >
              {/* nền ảnh khi được chọn */}
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={false}
                animate={{ opacity: chon ? 1 : 0, scale: chon ? 1.04 : 1 }}
                transition={{ duration: 1.2, ease: muot }}
              >
                <Image src={m.anh} alt={m.ten} fill sizes="400px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/40" />
              </motion.div>

              <div className="pointer-events-none relative z-10 flex flex-col items-start">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl transition-colors duration-500 ${
                    chon ? "nen-nhan text-black" : "bg-white/10 text-white/80"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 w-[260px] font-shoulders text-[30px] font-extrabold uppercase leading-[1.15] tracking-[0.3px]">
                  {m.ten}
                </h3>
              </div>

              {/* ảnh nhỏ khi chưa chọn */}
              <motion.div
                className="pointer-events-none relative z-10 mt-6 h-[210px] w-full overflow-hidden rounded-xl"
                initial={false}
                animate={{ opacity: chon ? 0 : 1, y: chon ? 10 : 0 }}
                transition={{ duration: 0.9, ease: muot }}
              >
                <Image src={m.anh} alt="" fill sizes="400px" className="object-cover opacity-80" />
              </motion.div>

              {/* mô tả khi được chọn */}
              <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 overflow-hidden">
                <motion.p
                  initial={false}
                  animate={{ opacity: chon ? 1 : 0, y: chon ? 0 : 50 }}
                  transition={{ duration: 1, ease: muot, delay: chon ? 0.12 : 0 }}
                  className="text-[17px] leading-[1.55] text-white/90"
                >
                  {m.moTa}
                </motion.p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
