"use client";

// Liên hệ (mẫu Benjamen "CTA" + "Contacts"): 2 thẻ mời hợp tác, rồi form gửi tin nhắn.
// Hiện tại: bấm "Gửi tin nhắn" sẽ mở ứng dụng email của người gửi, điền sẵn nội dung,
// gửi tới email của Đạt. Sau này có thể nối sang Google Sheet hoặc dịch vụ gửi form.

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Send } from "lucide-react";
import { LIEN_HE, THONG_TIN } from "../noi-dung";
import { TieuDeDoanVan } from "./GioiThieu";

const muot = [0.16, 1, 0.3, 1];

function O({ nhan, children }) {
  return (
    <label className="flex w-full flex-col gap-3">
      <span className="text-[17px] font-medium sm:text-[20px]">{nhan}</span>
      {children}
    </label>
  );
}

const kieuO =
  "w-full rounded-xl border border-white/15 bg-[#050608] px-5 py-4 text-[16px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-white/45 sm:px-6 sm:text-[17px]";

export default function LienHe() {
  const [ten, setTen] = useState("");
  const [email, setEmail] = useState("");
  const [web, setWeb] = useState("");
  const [quanTam, setQuanTam] = useState(LIEN_HE.luaChon[0]);
  const [noiDung, setNoiDung] = useState("");
  const [moChon, setMoChon] = useState(false);
  const [daGui, setDaGui] = useState(false);
  const [hoverThe, setHoverThe] = useState(false);

  const gui = (e) => {
    e.preventDefault();
    const tieuDe = `[Portfolio] ${quanTam} - ${ten || "Khách hàng mới"}`;
    const than = [
      `Họ tên: ${ten}`,
      `Email: ${email}`,
      web ? `Website: ${web}` : null,
      `Quan tâm: ${quanTam}`,
      "",
      noiDung,
    ]
      .filter((d) => d !== null)
      .join("\n");
    window.location.href = `mailto:${LIEN_HE.email}?subject=${encodeURIComponent(tieuDe)}&body=${encodeURIComponent(than)}`;
    setDaGui(true);
  };

  return (
    <section id="lien-he" className="flex flex-col items-start border-t border-white/10 py-24 lg:py-[110px]">
      <TieuDeDoanVan nhan="Liên hệ" doanVan={LIEN_HE.doanVan} />

      {/* ---------- 2 thẻ mời ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: muot }}
        className="mt-12 w-full rounded-[32px] border border-white/10 p-2 sm:p-4"
      >
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-stretch">
          <a
            href="#form-lien-he"
            onMouseEnter={() => setHoverThe(true)}
            onMouseLeave={() => setHoverThe(false)}
            className="group relative flex min-h-[400px] flex-1 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl bg-black p-6 sm:p-8"
          >
            <Image
              src="/hero-bg.jpg"
              alt=""
              fill
              sizes="540px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="flex flex-col font-shoulders font-extrabold uppercase">
                <span className="text-[46px] leading-none sm:text-[60px]">{LIEN_HE.theTrai[0]}</span>
                <span className="text-[38px] leading-[1.3] text-white/90 sm:text-[48px]">{LIEN_HE.theTrai[1]}</span>
                <span className="chu-nhan text-[32px] leading-[1.3] sm:text-[40px]">{LIEN_HE.theTrai[2]}.</span>
              </div>
              <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                <motion.span
                  animate={hoverThe ? { x: [0, 22, -22, 0], y: [0, -22, 22, 0], opacity: [1, 0, 0, 1] } : { x: 0, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <ArrowUpRight className="h-6 w-6" />
                </motion.span>
              </span>
            </div>
          </a>

          <div className="flex min-h-[400px] flex-1 flex-col justify-between gap-9 rounded-3xl bg-[#0f1013] p-6 sm:p-8">
            <div className="flex flex-col font-shoulders font-extrabold uppercase">
              <span className="text-[34px] leading-[1.3] text-white/50 sm:text-[42px]">{LIEN_HE.tieuDePhai[0]}</span>
              <span className="text-[46px] leading-none sm:text-[60px]">{LIEN_HE.tieuDePhai[1]}</span>
            </div>
            <div className="flex max-w-[480px] flex-wrap gap-2.5">
              {LIEN_HE.diemManh.map((d) => (
                <span
                  key={d}
                  className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[15px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ---------- Form ---------- */}
      <motion.div
        id="form-lien-he"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: muot }}
        className="mt-6 w-full scroll-mt-24 rounded-[32px] border border-white/10 p-2 sm:p-4"
      >
        <form onSubmit={gui} className="flex w-full flex-col items-center gap-10 rounded-2xl bg-[#0f1013] p-6 sm:p-10 lg:p-12">
          <div className="flex w-full flex-col gap-7">
            <div className="flex w-full flex-col gap-6 md:flex-row">
              <O nhan="Họ và tên">
                <input value={ten} onChange={(e) => setTen(e.target.value)} placeholder="Nguyễn Văn A" className={kieuO} required />
              </O>
              <O nhan="Email">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@congty.com"
                  className={kieuO}
                  required
                />
              </O>
            </div>

            <O nhan="Website (không bắt buộc)">
              <input value={web} onChange={(e) => setWeb(e.target.value)} placeholder="https://..." className={kieuO} />
            </O>

            <div className="relative flex w-full flex-col gap-3">
              <span className="text-[17px] font-medium sm:text-[20px]">Bạn quan tâm đến</span>
              <button type="button" onClick={() => setMoChon(!moChon)} className={`${kieuO} flex items-center justify-between text-left`}>
                <span>{quanTam}</span>
                <ChevronDown className={`h-5 w-5 text-white/50 transition-transform ${moChon ? "rotate-180" : ""}`} />
              </button>
              {moChon && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMoChon(false)} />
                  <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-white/10 bg-[#16171b] py-2 shadow-2xl">
                    {LIEN_HE.luaChon.map((l) => (
                      <button
                        type="button"
                        key={l}
                        onClick={() => {
                          setQuanTam(l);
                          setMoChon(false);
                        }}
                        className={`block w-full px-6 py-3 text-left text-[16px] hover:bg-white/5 ${quanTam === l ? "font-semibold text-white" : "text-white/70"}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <O nhan="Kể mình nghe về dự án của bạn">
              <textarea
                value={noiDung}
                onChange={(e) => setNoiDung(e.target.value)}
                placeholder="Mục tiêu, nền tảng sẽ đăng, thời hạn, tài liệu đang có..."
                className={`${kieuO} h-[200px] resize-none`}
                required
              />
            </O>
          </div>

          <div className="flex w-full flex-col items-center gap-3">
            <button
              type="submit"
              className="nen-nhan flex w-full items-center justify-center gap-4 rounded-full px-8 py-5 text-[18px] font-semibold text-black sm:text-[20px]"
            >
              Gửi tin nhắn <Send className="h-5 w-5" />
            </button>
            <p className="text-center text-[13px] text-white/45">
              {daGui
                ? "Ứng dụng email của bạn đã được mở với nội dung điền sẵn, bạn chỉ cần bấm gửi."
                : "Bấm gửi sẽ mở ứng dụng email của bạn với nội dung điền sẵn."}
            </p>
          </div>

          <div className="flex w-full flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-gradient-to-tr from-[var(--nhan-2)] to-[var(--nhan-1)] p-[1.5px]">
                <img src={THONG_TIN.anhDaiDien} alt={THONG_TIN.ten} className="h-full w-full rounded-full border-2 border-[#0f1013] object-cover" />
              </span>
              <div className="flex flex-col items-center gap-1.5 sm:items-start">
                <a href={`mailto:${LIEN_HE.email}`} className="text-[20px] font-semibold sm:text-[22px]">
                  {LIEN_HE.email}
                </a>
                <span className="text-[15px] text-white/55">{LIEN_HE.thoiGianTraLoi}</span>
              </div>
            </div>
            <span className="flex items-center gap-2.5 rounded-md border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b880] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10b880]" />
              </span>
              <span className="font-shoulders text-[16px] font-bold uppercase tracking-wide">Đang nhận dự án</span>
            </span>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
