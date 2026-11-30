"use client";

// Dải tên/logo khách hàng chạy ngang liên tục (mẫu Benjamen), tông tối.

import { motion } from "framer-motion";
import { KHACH_HANG, CAU_KHACH_HANG } from "../noi-dung";

function MotKhach({ k }) {
  if (k.logo) {
    // brightness-0 + invert: biến logo màu thành logo trắng cho hợp nền tối
    return (
      <img
        src={k.logo}
        alt={k.ten}
        title={k.ten}
        draggable={false}
        style={{ height: k.cao || 48 }}
        className="w-auto max-w-[220px] flex-shrink-0 object-contain opacity-75 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
      />
    );
  }
  return (
    <span className="whitespace-nowrap font-shoulders text-[30px] font-extrabold uppercase tracking-[0.04em] text-white/30 transition-colors duration-300 hover:text-white/80">
      {k.ten}
    </span>
  );
}

export default function DaiKhachHang() {
  // mỗi "bộ" chứa danh sách 2 lần cho đủ dài; 2 bộ giống hệt nhau nối tiếp để chạy vòng liền mạch
  const bo = [...KHACH_HANG, ...KHACH_HANG];
  return (
    <section className="flex w-full flex-col items-center gap-8 pb-16">
      <h2 className="max-w-[460px] text-center text-[14px] font-medium uppercase leading-[1.6] tracking-[0.06em] text-white/60">
        {CAU_KHACH_HANG}
      </h2>
      <div className="relative w-full overflow-hidden py-3">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-[80px] bg-gradient-to-r from-[#050608] to-transparent sm:w-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-[80px] bg-gradient-to-l from-[#050608] to-transparent sm:w-[120px]" />
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
        >
          {[0, 1].map((s) => (
            <div key={s} className="flex items-center gap-[80px] pr-[80px]" aria-hidden={s === 1}>
              {bo.map((k, i) => (
                <MotKhach key={i} k={k} />
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
