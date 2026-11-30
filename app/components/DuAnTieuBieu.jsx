"use client";

// Dự án tiêu biểu (mẫu Benjamen "Case Studies"): các thẻ chồng lên nhau khi kéo trang,
// thẻ phía sau thu nhỏ dần. Trên điện thoại thì xếp dọc bình thường.

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { DU_AN } from "../noi-dung";
import { moVideo } from "./XemVideo";

const muot = [0.16, 1, 0.3, 1];

function TheDuAn({ d, i, tong, tienDo }) {
  const nhoLai = useTransform(tienDo, [i / tong, 1], [1, 1 - (tong - 1 - i) * 0.05]);
  const toiLai = useTransform(tienDo, [i / tong, 1], [1, 1 - (tong - 1 - i) * 0.25]);
  const locSang = useTransform(toiLai, (v) => `brightness(${v})`);

  return (
    <div className="lg:sticky lg:h-[520px]" style={{ top: 110 + i * 36 }}>
      <motion.div
        style={{ scale: nhoLai, filter: locSang, transformOrigin: "top center" }}
        className="flex w-full flex-col gap-8 rounded-3xl border border-white/10 bg-[#0f1013] p-6 shadow-[0_30px_70px_rgba(0,0,0,.45)] sm:p-8 lg:h-[480px] lg:flex-row lg:items-center lg:p-10"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-7">
          <div>
            <span className="chu-nhan text-[14px] font-semibold">{String(i + 1).padStart(2, "0")} / {String(tong).padStart(2, "0")}</span>
            <h3 className="mt-2 font-shoulders text-[30px] font-extrabold uppercase leading-[1.15] sm:text-[34px]">{d.ten}</h3>
            <p className="mt-2 text-[16px] leading-[1.55] text-white/75">{d.moTa}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-[20px] font-semibold">Thách thức</h4>
              <p className="mt-1.5 text-[15px] leading-[1.5] text-white/60">{d.thachThuc}</p>
            </div>
            <div>
              <h4 className="text-[20px] font-semibold">Giải pháp</h4>
              <p className="mt-1.5 text-[15px] leading-[1.5] text-white/60">{d.giaiPhap}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            {[
              [d.so1, d.nhan1],
              [d.so2, d.nhan2],
            ].map(([so, nhan]) => (
              <div key={nhan} className="flex items-center gap-3">
                <span className="chu-nhan font-shoulders text-[38px] font-extrabold leading-none">{so}</span>
                <span className="max-w-[110px] text-[14px] font-medium leading-tight text-white/80">{nhan}</span>
              </div>
            ))}
            <button
              onClick={() => moVideo(d)}
              className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[14px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <Play className="h-4 w-4 fill-current" /> Xem video
            </button>
          </div>
        </div>

        <button
          onClick={() => moVideo(d)}
          className="group relative h-[300px] w-full flex-shrink-0 overflow-hidden rounded-2xl bg-[#1c1c1d] lg:h-[400px] lg:w-[340px]"
        >
          <Image src={d.anh} alt={d.ten} fill sizes="340px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
            <Play className="h-5 w-5 fill-white text-white" />
          </span>
        </button>
      </motion.div>
    </div>
  );
}

export default function DuAnTieuBieu() {
  const khung = useRef(null);
  const { scrollYProgress } = useScroll({ target: khung, offset: ["start start", "end end"] });

  return (
    <section id="du-an" className="flex flex-col items-start border-t border-white/10 pb-16 pt-24 lg:pt-[110px]">
      <div className="mb-12 flex w-full items-end justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: muot }}
          className="font-shoulders text-[48px] font-extrabold uppercase leading-none sm:text-[58px] lg:text-[68px]"
        >
          Dự án <span className="chu-nhan">tiêu biểu</span>
        </motion.h2>
        <p className="hidden max-w-[300px] text-right text-[15px] leading-relaxed text-white/55 sm:block">
          Câu chuyện phía sau từng video: bài toán và cách mình giải.
        </p>
      </div>

      <div ref={khung} className="flex w-full flex-col gap-8 lg:gap-0">
        {DU_AN.map((d, i) => (
          <TheDuAn key={d.ten} d={d} i={i} tong={DU_AN.length} tienDo={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
