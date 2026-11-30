"use client";

// Website (mẫu Benjamen "Featured Work"): các thẻ dự án lớn, xếp so le.

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WEBSITE } from "../noi-dung";

const muot = [0.16, 1, 0.3, 1];

export default function WebsiteDaLam() {
  // chia thành từng hàng 2 thẻ; hàng lẻ thẻ trái cao, hàng chẵn thẻ phải cao
  const hang = [];
  for (let i = 0; i < WEBSITE.length; i += 2) hang.push(WEBSITE.slice(i, i + 2));

  return (
    <section id="website" className="flex flex-col items-start border-t border-white/10 py-24 lg:py-[110px]">
      <div className="mb-12 flex w-full items-end justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: muot }}
          className="font-shoulders text-[48px] font-extrabold uppercase leading-none sm:text-[58px] lg:text-[68px]"
        >
          Website <span className="chu-nhan">đã làm</span>
        </motion.h2>
        <p className="hidden max-w-[320px] text-right text-[15px] leading-relaxed text-white/55 sm:block">
          Thiết kế và dựng bằng vibe code, chạy mượt trên máy tính và điện thoại.
        </p>
      </div>

      <div className="flex w-full flex-col gap-12">
        {hang.map((h, k) => (
          <div key={k} className="flex w-full flex-col gap-12 sm:flex-row sm:items-start sm:gap-4">
            {h.map((w, j) => {
              const cao = (k + j) % 2 === 0;
              return (
                <motion.a
                  key={w.anh}
                  href={w.link}
                  target={w.link?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, delay: j * 0.15, ease: muot }}
                  className="group flex w-full flex-col items-start sm:w-1/2"
                >
                  <div className={`relative w-full overflow-hidden rounded-[20px] border border-white/10 ${cao ? "h-[280px] md:h-[440px]" : "h-[240px] md:h-[360px]"}`}>
                    <Image
                      src={w.anh}
                      alt={w.ten}
                      fill
                      sizes="(min-width:1024px) 540px, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:rotate-1 group-hover:scale-105"
                    />
                    <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-6 flex flex-wrap items-baseline gap-2 font-shoulders text-[34px] font-extrabold uppercase leading-[1.2] sm:text-[40px]">
                    <span>{w.ten}</span>
                    <span className="text-white/35">· {w.nam}</span>
                  </h3>
                  <span className="mt-1 text-[17px] text-white/65">{w.moTa}</span>
                </motion.a>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
