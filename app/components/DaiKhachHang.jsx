"use client";

// Dải tên/logo khách hàng chạy ngang liên tục (mẫu Benjamen), tông tối.

import { motion } from "framer-motion";
import { KHACH_HANG, CAU_KHACH_HANG } from "../noi-dung";

function MotKhach({ k }) {
  if (k.logo) {
    return <img src={k.logo} alt={k.ten} className="h-[32px] max-w-[160px] object-contain opacity-50 grayscale invert" />;
  }
  return (
    <span className="whitespace-nowrap font-shoulders text-[30px] font-extrabold uppercase tracking-[0.04em] text-white/30 transition-colors duration-300 hover:text-white/80">
      {k.ten}
    </span>
  );
}

export default function DaiKhachHang() {
  const hang = [...KHACH_HANG, ...KHACH_HANG];
  return (
    <section className="flex w-full flex-col items-center gap-8 pb-16">
      <h2 className="max-w-[460px] text-center text-[14px] font-medium uppercase leading-[1.6] tracking-[0.06em] text-white/60">
        {CAU_KHACH_HANG}
      </h2>
      <div className="relative w-full overflow-hidden py-3">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-[80px] bg-gradient-to-r from-[#050608] to-transparent sm:w-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-[80px] bg-gradient-to-l from-[#050608] to-transparent sm:w-[120px]" />
        <motion.div
          className="flex w-max items-center gap-[64px]"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {hang.map((k, i) => (
            <MotKhach key={i} k={k} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
