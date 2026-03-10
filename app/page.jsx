'use client';

import { useState, useEffect, useRef } from "react";

const SITE = {
  name: "Nguyễn Tiến Đạt",
  tagline: "Dựng phim • Nội dung AI • Thiết kế Website",
  hero: {
    subtitle: "Portfolio Cá Nhân",
    heading: "Kể Chuyện Bằng Hình Ảnh",
    description: "Video Editor đam mê kể chuyện bằng hình ảnh, thành thạo dựng phim và ứng dụng AI vào sáng tạo nội dung.",
    cta: "Xem Portfolio",
  },
  services: [
    { num: "01", title: "Dựng Video", desc: "Sản xuất video ngắn cho mạng xã hội, phim thương hiệu và video quảng cáo chất lượng cao." },
    { num: "02", title: "Nội Dung AI", desc: "Ứng dụng AI tạo hình ảnh và video chân thực cho các chiến dịch marketing." },
    { num: "03", title: "Thiết Kế Website", desc: "Thiết kế và phát triển website chuyên nghiệp, hiện đại, tối ưu trải nghiệm người dùng." },
  ],
  projects: [
    { title: "Dang Man Campaign", category: "Nội dung AI & Video", color: "#1a1a2e" },
    { title: "T98 Rehab Skits", category: "Video Hài", color: "#2d3436" },
    { title: "MinAI Demo Video", category: "Video Sản Phẩm", color: "#0a3d62" },
    { title: "Dacy Business Park", category: "Quảng Cáo Doanh Nghiệp", color: "#1e3a2b" },
    { title: "Container Food Court", category: "Mô Hình 3D", color: "#3c1642" },
    { title: "Real Estate Renders", category: "Hình Ảnh AI", color: "#2c2c54" },
  ],
  stats: [
    { value: "50+", label: "Dự Án" },
    { value: "12", label: "Khách Hàng" },
    { value: "3M+", label: "Lượt Xem" },
    { value: "98%", label: "Hài Lòng" },
  ],
  contact: {
    email: "hello@hasagency.com",
    phone: "+1 (512) 000-0000",
    location: "Việt Nam",
  },
};

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, isVisible];
};

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const [ref, isVisible] = useInView();
  const transforms = { up: "translateY(40px)", down: "translateY(-40px)", left: "translateX(40px)", right: "translateX(-40px)", none: "none" };
  return (
    <div ref={ref} className={className} style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "none" : transforms[direction],
      transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>
      {children}
    </div>
  );
};

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["home", "about", "services", "projects", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#FFFFFF", background: "#0A0A0A", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes scroll-line {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(20px); opacity: 0.3; }
        }

        :root {
          --bg: #0A0A0A;
          --bg-alt: #111111;
          --card-bg: #1A1A1A;
          --text: #FFFFFF;
          --text-muted: #999999;
          --accent: #4ADE80;
          --accent-light: #4ADE80;
          --accent-glow: rgba(74, 222, 128, 0.08);
          --border: rgba(255,255,255,0.1);
          --radius: 16px;
          --serif: 'Playfair Display', Georgia, serif;
          --sans: 'DM Sans', -apple-system, sans-serif;
        }

        .nav-link {
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.02em;
          padding: 8px 0;
          cursor: pointer;
          position: relative;
          transition: color 0.3s;
        }
        .nav-link:hover, .nav-link.active { color: var(--accent); }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: var(--accent);
          border-radius: 2px;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 32px;
          background: var(--accent);
          color: #0A0A0A;
          border: none;
          border-radius: 100px;
          font-family: var(--sans);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
        }
        .btn-primary:hover {
          background: var(--accent-light);
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(74,222,128,0.25);
        }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 30px;
          background: transparent;
          color: #FFFFFF;
          border: 1.5px solid rgba(255,255,255,0.2);
          border-radius: 100px;
          font-family: var(--sans);
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
        }
        .btn-outline:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-glow);
        }

        .section-label {
          font-family: var(--sans);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-label::before {
          content: '';
          width: 32px; height: 1.5px;
          background: var(--accent);
          display: block;
        }

        .section-title {
          font-family: var(--serif);
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 700;
          line-height: 1.15;
          color: var(--text);
          letter-spacing: -0.02em;
        }

        .project-card {
          position: relative;
          border-radius: var(--radius);
          overflow: hidden;
          aspect-ratio: 4/3;
          cursor: pointer;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card:hover { transform: scale(1.03); }
        .project-card:hover .project-overlay { opacity: 1; }
        .project-card:hover .project-arrow { transform: translate(0,0); opacity: 1; }

        .project-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.85) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 28px;
          opacity: 0.7;
          transition: opacity 0.4s;
        }

        .project-arrow {
          position: absolute;
          top: 20px; right: 20px;
          width: 44px; height: 44px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(8px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(10px, -10px);
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .service-card {
          padding: 40px 32px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--card-bg);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 3px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .service-card:hover {
          border-color: transparent;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transform: translateY(-4px);
        }
        .service-card:hover::before { transform: scaleX(1); }

        .stat-item {
          text-align: center;
          padding: 32px 20px;
        }
        .stat-value {
          font-family: var(--serif);
          font-size: 48px;
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
        }
        .stat-label {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: 8px;
          font-weight: 500;
        }

        .gallery-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          aspect-ratio: 1;
          transition: transform 0.4s;
        }
        .gallery-item:hover { transform: scale(1.05); }
        .gallery-item:hover .gallery-icon { opacity: 1; transform: translate(-50%,-50%) scale(1); }

        .gallery-icon {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%) scale(0.8);
          width: 48px; height: 48px;
          background: rgba(26,26,26,0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        .footer-link {
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s;
          display: block;
          padding: 4px 0;
        }
        .footer-link:hover { color: white; }

        .mobile-menu {
          position: fixed;
          inset: 0;
          background: rgba(10,10,10,0.98);
          backdrop-filter: blur(20px);
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
        }
        .mobile-menu .nav-link { font-size: 24px; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-btn { display: flex !important; }
          .hero-grid { flex-direction: column !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .about-grid { flex-direction: column !important; }
          .footer-grid { grid-template-columns: 1fr !important; text-align: center; }
          .section-padding { padding: 80px 20px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "all 0.4s",
        padding: scrolled ? "12px 0" : "20px 0",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("home")}>
            <img src="/avatar.jpg" alt="Tien Dat" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
            <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em", color: "#FFFFFF" }}>Tien Dat</span>
          </div>

          <div className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {[["home", "Trang Chủ"], ["about", "Giới Thiệu"], ["services", "Dịch Vụ"], ["projects", "Dự Án"], ["contact", "Liên Hệ"]].map(([id, label]) => (
              <span key={id} className={`nav-link ${activeSection === id ? "active" : ""}`} onClick={() => scrollTo(id)}>
                {label}
              </span>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80", display: "inline-block", animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 12, color: "#4ADE80", fontWeight: 600 }}>Available</span>
            </div>
            <button onClick={() => scrollTo("contact")} style={{ padding: "10px 24px", fontSize: 14, background: "transparent", border: "1px solid rgba(255,255,255,0.3)", color: "#FFFFFF", borderRadius: 100, fontFamily: "var(--sans)", fontWeight: 600, cursor: "pointer", transition: "all 0.3s" }}>Liên Hệ</button>
          </div>

          <button className="mobile-btn" onClick={() => setMenuOpen(!menuOpen)} style={{
            display: "none", background: "none", border: "none", cursor: "pointer", padding: 8,
            flexDirection: "column", gap: 5, zIndex: 1001,
          }}>
            <span style={{ width: 24, height: 2, background: menuOpen ? "transparent" : "#FFFFFF", transition: "0.3s" }} />
            <span style={{ width: 24, height: 2, background: "#FFFFFF", transform: menuOpen ? "rotate(45deg) translate(0, -3.5px)" : "none", transition: "0.3s" }} />
            <span style={{ width: 24, height: 2, background: "#FFFFFF", transform: menuOpen ? "rotate(-45deg) translate(0, 3.5px)" : "none", transition: "0.3s" }} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {[["home", "Trang Chủ"], ["about", "Giới Thiệu"], ["services", "Dịch Vụ"], ["projects", "Dự Án"], ["contact", "Liên Hệ"]].map(([id, label]) => (
            <span key={id} className="nav-link" onClick={() => scrollTo(id)} style={{ fontSize: 28 }}>
              {label}
            </span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", background: "#0A0A0A", overflow: "hidden" }}>
        {/* Portrait on the right with gradient mask */}
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "55%", zIndex: 0 }}>
          <img src="/about-portrait.jpg" alt="" style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: "35% center",
            filter: "grayscale(80%) contrast(1.1)",
            maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 10%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 50%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 10%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,1) 50%)",
          }} />
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative", zIndex: 1, padding: "140px 32px 100px" }}>
          <div style={{ maxWidth: 650 }}>
            <FadeIn>
              <div className="section-label" style={{ color: "rgba(255,255,255,0.5)", marginBottom: 28 }}>{SITE.hero.subtitle}</div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(56px, 8vw, 90px)", fontWeight: 700, lineHeight: 1.0, letterSpacing: "-0.03em", marginBottom: 8, color: "#FFFFFF" }}>
                KỂ CHUYỆN
              </h1>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 32, color: "#4ADE80" }}>
                Bằng Hình Ảnh
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p style={{ fontSize: 18, lineHeight: 1.8, color: "rgba(255,255,255,0.65)", maxWidth: 520, marginBottom: 40 }}>
                {SITE.hero.description}
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", background: "transparent", border: "1.5px solid #4ADE80", color: "#4ADE80", borderRadius: 100, fontFamily: "var(--sans)", fontSize: 15, fontWeight: 600, letterSpacing: "0.02em", cursor: "pointer", transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }} onClick={() => scrollTo("projects")}>
                  {SITE.hero.cta}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 30px", background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)", color: "#FFFFFF", borderRadius: 100, fontFamily: "var(--sans)", fontSize: 15, fontWeight: 500, cursor: "pointer", transition: "all 0.3s" }} onClick={() => scrollTo("about")}>
                  Tìm Hiểu Thêm
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, left: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, zIndex: 2 }}>
          <span style={{ transform: "rotate(-90deg)", fontSize: 11, letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #4ADE80, transparent)", animation: "scroll-line 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding" style={{ padding: "120px 32px 80px", background: "#080808" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="about-grid" style={{ display: "flex", gap: 60, alignItems: "center" }}>
            <FadeIn style={{ flex: "1 1 45%" }}>
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src="/about-editing.jpg" alt="Nguyen Tien Dat" style={{ width: "100%", maxHeight: 500, objectFit: "cover", objectPosition: "center top", display: "block", filter: "brightness(1.15) contrast(1.05)", maskImage: "linear-gradient(to right, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 100%)" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(61, 220, 132, 0.06)", mixBlendMode: "multiply", pointerEvents: "none" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(to top, #080808, transparent)", pointerEvents: "none" }} />
              </div>
            </FadeIn>
            <div style={{ flex: "1 1 55%" }}>
              <FadeIn>
                <div className="section-label">Giới Thiệu</div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(40px, 4vw, 64px)", fontWeight: 700, lineHeight: 1.15, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: 24 }}>
                  Nơi Sáng Tạo<br />Gặp <span style={{ color: "var(--accent)", fontStyle: "italic" }}>Công Nghệ</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p style={{ fontSize: 17, lineHeight: 1.9, color: "rgba(255,255,255,0.7)", marginBottom: 36, maxWidth: 590 }}>
                  Video Editor với niềm đam mê kể chuyện bằng hình ảnh. Chuyên sản xuất nội dung video chất lượng cao, kết hợp kỹ năng dựng phim chuyên nghiệp với các công cụ AI tiên tiến để tạo ra nội dung sáng tạo và hiệu quả.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <button style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", background: "transparent", border: "1px solid rgba(74,222,128,0.5)", color: "#4ADE80", borderRadius: 100, fontFamily: "var(--sans)", fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "all 0.3s" }} onClick={() => scrollTo("services")}>
                  Dịch Vụ
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap" }}>
                  {["Claude AI", "After Effects", "Kling AI", "CapCut", "Nano Banana"].map(tag => (
                    <span key={tag} style={{ display: "inline-flex", padding: "8px 16px", borderRadius: 100, border: "1px solid rgba(255,255,255,0.2)", fontSize: 13, color: "rgba(255,255,255,0.6)", marginRight: 8, marginBottom: 8 }}>{tag}</span>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-padding" style={{ padding: "120px 32px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <FadeIn>
              <div className="section-label" style={{ justifyContent: "center" }}>Dịch Vụ</div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="section-title">Dịch Vụ Của Tôi</h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p style={{ fontSize: 16, color: "var(--text-muted)", maxWidth: 560, margin: "16px auto 0", lineHeight: 1.7 }}>
                Từ ý tưởng đến sản phẩm hoàn chỉnh, tôi đảm nhận mọi khâu trong quy trình sản xuất nội dung.
              </p>
            </FadeIn>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 960, margin: "0 auto" }}>
            {SITE.services.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="service-card">
                  <div style={{ fontSize: 48, fontFamily: "var(--serif)", fontWeight: 700, color: "var(--accent)", opacity: 0.2, lineHeight: 1, marginBottom: 20 }}>{s.num}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em" }}>{s.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--text-muted)" }}>{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-padding" style={{ padding: "120px 32px", background: "var(--bg-alt)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 24 }}>
            <div>
              <FadeIn>
                <div className="section-label">Portfolio</div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="section-title">Dự Án Nổi Bật</h2>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <button className="btn-outline">
                Xem Tất Cả
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </FadeIn>
          </div>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {SITE.projects.map((p, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="project-card" style={{ background: p.color }}>
                  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 70%, ${p.color}88, ${p.color})`, opacity: 0.8 }} />
                  <div style={{ position: "absolute", inset: 0, background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\"><circle cx=\"100\" cy=\"100\" r=\"80\" fill=\"none\" stroke=\"rgba(255,255,255,0.03)\" stroke-width=\"0.5\"/><circle cx=\"100\" cy=\"100\" r=\"40\" fill=\"none\" stroke=\"rgba(255,255,255,0.02)\" stroke-width=\"0.5\"/></svg>')" }} />
                  <div className="project-overlay">
                    <div className="project-arrow">
                      <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M12 4H6M12 4v6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{p.category}</div>
                    <div style={{ color: "white", fontSize: 22, fontFamily: "var(--serif)", fontWeight: 700 }}>{p.title}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY (Instagram-style) */}
      <section style={{ padding: "80px 32px", background: "var(--card-bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div className="section-label" style={{ justifyContent: "center" }}>Theo Dõi</div>
              <h2 className="section-title" style={{ fontSize: 36 }}>@tiendat</h2>
            </div>
          </FadeIn>
          <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
            {[
              "linear-gradient(135deg, #264653, #2a9d8f)",
              "linear-gradient(135deg, #e76f51, #f4a261)",
              "linear-gradient(135deg, #1a1a2e, #16213e)",
              "linear-gradient(135deg, #2d6a4f, #40916c)",
              "linear-gradient(135deg, #3c1642, #6c4070)",
              "linear-gradient(135deg, #0a3d62, #38ada9)",
            ].map((bg, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="gallery-item" style={{ background: bg }}>
                  <div className="gallery-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="var(--accent)" />
                    </svg>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a1a", color: "white", padding: "80px 32px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: 48, marginBottom: 60 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <img src="/avatar.jpg" alt="Tien Dat" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                <span style={{ fontWeight: 700, fontSize: 18 }}>Tien Dat</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
                Kể chuyện bằng hình ảnh. Dựng video, nội dung AI và thiết kế website chuyên nghiệp.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, letterSpacing: "0.05em", textTransform: "uppercase" }}>Liên Kết</h4>
              {[["home", "Trang Chủ"], ["about", "Giới Thiệu"], ["services", "Dịch Vụ"], ["projects", "Dự Án"], ["contact", "Liên Hệ"]].map(([id, label]) => (
                <a key={id} className="footer-link" href="#" onClick={(e) => { e.preventDefault(); scrollTo(id); }}>{label}</a>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, letterSpacing: "0.05em", textTransform: "uppercase" }}>Dịch Vụ</h4>
              {["Dựng Video", "Nội Dung AI", "Thiết Kế Website"].map(s => (
                <span key={s} className="footer-link" style={{ cursor: "default" }}>{s}</span>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, letterSpacing: "0.05em", textTransform: "uppercase" }}>Liên Hệ</h4>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>
                {SITE.contact.email}<br/>{SITE.contact.phone}<br/>{SITE.contact.location}
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                {["Instagram", "YouTube", "LinkedIn"].map(s => (
                  <div key={s} style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: "rgba(255,255,255,0.5)",
                    cursor: "pointer", transition: "all 0.3s",
                  }}>
                    {s[0]}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>© 2025 Nguyễn Tiến Đạt. Bản quyền thuộc về Nguyễn Tiến Đạt.</span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Bảo Mật", "Điều Khoản"].map(l => (
                <a key={l} href="#" style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
