"use client";

// Menu cố định bên trái (theo mẫu Benjamen), chuyển sang tông tối.
// Trên điện thoại: thanh trên cùng + menu thả xuống.

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { THONG_TIN, MUC_MENU, CONG_CU, SO_CONG_CU_THEM, MANG_XA_HOI } from "../noi-dung";

function cuonToi(id) {
  if (id === "trang-chu") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

function DuongKe() {
  return <div className="my-1 h-px w-[144px] bg-white/10" />;
}

function CongCu() {
  return (
    <div className="flex items-center gap-2">
      {CONG_CU.map((c) => (
        <span
          key={c.ten}
          title={c.ten}
          className="grid h-[30px] w-[30px] place-items-center rounded-full border border-white/15 bg-white/5 text-[11px] font-semibold transition-transform duration-200 hover:scale-110"
          style={{ color: c.mau }}
        >
          {c.chu}
        </span>
      ))}
      <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[10px] font-semibold text-black">
        {SO_CONG_CU_THEM}
      </span>
    </div>
  );
}

function MangXaHoi() {
  return (
    <div className="flex items-center gap-2">
      {MANG_XA_HOI.map((m) => (
        <a
          key={m.ten}
          href={m.link}
          target="_blank"
          rel="noreferrer"
          title={m.ten}
          className="grid h-[30px] w-[30px] place-items-center rounded-full border border-white/15 text-[11px] font-semibold text-white/60 transition-all duration-300 hover:scale-110 hover:border-transparent hover:bg-white hover:text-black"
        >
          {m.chu}
        </a>
      ))}
    </div>
  );
}

export default function MenuTrai() {
  const [dangXem, setDangXem] = useState("trang-chu");
  const [moMenu, setMoMenu] = useState(false);

  // Đánh dấu mục đang xem khi kéo trang: mục nào đang nằm ở giữa màn hình
  useEffect(() => {
    let cho = false;
    const kiemTra = () => {
      cho = false;
      const giua = window.innerHeight * 0.45;
      let hienTai = MUC_MENU[0].id;
      for (const m of MUC_MENU) {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top <= giua) hienTai = m.id;
      }
      setDangXem(hienTai);
    };
    const khiCuon = () => {
      if (!cho) {
        cho = true;
        requestAnimationFrame(kiemTra);
      }
    };
    kiemTra();
    window.addEventListener("scroll", khiCuon, { passive: true });
    return () => window.removeEventListener("scroll", khiCuon);
  }, []);

  const bamMuc = (id) => {
    setDangXem(id);
    setMoMenu(false);
    cuonToi(id);
  };

  return (
    <>
      {/* ---------- ĐIỆN THOẠI: thanh trên cùng ---------- */}
      <div className="fixed inset-x-0 top-0 z-50 flex h-[64px] items-center justify-between border-b border-white/10 bg-[#050608]/85 px-4 backdrop-blur-md lg:hidden">
        <button onClick={() => bamMuc("trang-chu")} className="flex items-center gap-3">
          <img src={THONG_TIN.anhDaiDien} alt={THONG_TIN.ten} className="h-9 w-9 rounded-full object-cover" />
          <span className="font-shoulders text-[22px] font-extrabold uppercase tracking-wide">{THONG_TIN.ten}</span>
        </button>
        <button onClick={() => setMoMenu(!moMenu)} aria-label="Mở menu" className="p-2">
          {moMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {moMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoMenu(false)}
              className="fixed inset-0 top-[64px] z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed inset-x-0 top-[64px] z-50 flex flex-col gap-6 overflow-hidden border-b border-white/10 bg-[#0d0e11] p-6 lg:hidden"
            >
              <div className="flex flex-col gap-3">
                {MUC_MENU.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => bamMuc(m.id)}
                    className={`text-left text-base ${dangXem === m.id ? "font-semibold text-white" : "text-white/55"}`}
                  >
                    {m.nhan}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                <span className="text-xs text-white/40">Công cụ mình dùng</span>
                <CongCu />
              </div>
              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                <span className="text-xs text-white/40">Kết nối</span>
                <MangXaHoi />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ---------- MÁY TÍNH: menu cố định bên trái ---------- */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="an-thanh-cuon fixed bottom-0 top-0 z-40 hidden w-[186px] flex-col items-start gap-4 overflow-y-auto border-r border-white/10 px-4 pb-12 pt-12 lg:flex"
        style={{ left: "calc(max(64px, (100vw - 1440px) / 2 + 64px))" }}
      >
        <div className="relative grid h-[58px] w-[58px] place-items-center rounded-full bg-gradient-to-tr from-[var(--nhan-2)] to-[var(--nhan-1)] p-[1.5px]">
          <img
            src={THONG_TIN.anhDaiDien}
            alt={THONG_TIN.ten}
            className="h-full w-full rounded-full border-2 border-[#050608] object-cover"
          />
        </div>

        <p className="w-[150px] text-[13px] font-medium leading-snug text-white/70">{THONG_TIN.vaiTro}</p>

        <div className="mt-1 flex flex-col leading-none">
          <span className="text-[30px] font-semibold tracking-[-1px]">Nguyễn</span>
          <span className="text-[30px] font-semibold tracking-[-1px]">Tiến Đạt</span>
        </div>

        <DuongKe />

        <nav className="flex select-none flex-col items-start gap-3 self-stretch">
          {MUC_MENU.map((m) => {
            const dang = dangXem === m.id;
            return (
              <button
                key={m.id}
                onClick={() => bamMuc(m.id)}
                className={`relative text-left text-[16px] transition-all duration-300 hover:translate-x-1 ${
                  dang ? "font-semibold text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {m.nhan}
                {dang && (
                  <motion.span
                    layoutId="cham-menu"
                    className="nen-nhan absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <DuongKe />

        <div className="flex flex-col gap-3">
          <span className="text-[13px] font-medium text-white/50">Công cụ mình dùng</span>
          <CongCu />
        </div>

        <DuongKe />

        <div className="flex flex-col gap-3">
          <span className="text-[13px] font-medium text-white/50">Kết nối</span>
          <MangXaHoi />
        </div>
      </motion.aside>
    </>
  );
}
