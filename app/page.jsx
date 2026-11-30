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
    { num: "02", title: "Ảnh", desc: "Ứng dụng AI tạo hình ảnh và video chân thực cho các chiến dịch marketing." },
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
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState(null);
  const [modalServiceKey, setModalServiceKey] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const modalData = {
    video: { label: '01 — Dựng Video', title: 'Video Portfolio', defaultFilter: 'video' },
    ai: { label: '02 — Ảnh', title: 'AI Content Portfolio', defaultFilter: 'image' },
    web: { label: '03 — Thiết Kế Website', title: 'Website Portfolio', defaultFilter: 'web' },
  };

  const projects = [
    { id: 1, type: "video", thumbClass: "thumb-1", badge: "Video", badgeClass: "type-video", cat: "AI Video · 2025", name: "Bee Construction — Project Showcase", desc: "Video giới thiệu dự án hoàn thành của Bee Construction. Hầu hết các cảnh được tạo bằng AI từ những bức ảnh công trình thực tế.", videoUrl: "https://player.vimeo.com/video/1172110129?autoplay=1" },
    { id: 2, type: "video", thumbClass: "thumb-2", badge: "Video", badgeClass: "type-video", cat: "Commercial · 2024", name: "Dang Law Group — Brand Film", desc: "Video thương hiệu kết hợp comic superhero và talking head cho law firm tại Texas.", videoUrl: "https://player.vimeo.com/video/1173891589?autoplay=1" },
    { id: 3, type: "video", thumbClass: "thumb-3", badge: "Video", badgeClass: "type-video", cat: "AI VIDEO · 2026", name: "The Explorer — Real Estate Profile", desc: "Một cách kể chuyện bất động sản mới lạ bằng 100% AI. Thay vì kiến thức rập khuôn nhàm chán, khách hàng được hóa thân thành nhà thám hiểm, đại diện cho người dẫn đường đáng tin cậy.", videoUrl: "https://player.vimeo.com/video/1174455352?autoplay=1" },
    { id: 4, type: "image", thumb: "/thumbnails/miami-vice-festival.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — Festival Promo", desc: "Thiết kế quảng cáo sự kiện Sandestin Gumbo Festival cho Miami Vice Luxury Retreat." },
    { id: 7, type: "image", thumb: "/thumbnails/miami-vice-day.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — A Day of Luxury", desc: "Bộ ảnh trải nghiệm một ngày hoàn hảo tại Destin, Florida — từ sáng đến hoàng hôn." },
    { id: 8, type: "image", thumb: "/thumbnails/miami-vice-boating.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — Boating Season", desc: "Thiết kế quảng cáo mùa chèo thuyền tại Destin cho Miami Vice." },
    { id: 9, type: "image", thumb: "/thumbnails/miami-vice-dolphins.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — Ocean Adventures", desc: "Ảnh AI thể hiện trải nghiệm ngắm cá heo và câu cá tại Destin." },
    { id: 10, type: "image", thumb: "/thumbnails/miami-vice-pool.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — Poolside Living", desc: "Thiết kế quảng cáo hồ bơi và nghỉ dưỡng cao cấp tại Miami Vice." },
    { id: 11, type: "image", thumb: "/thumbnails/miami-vice-villa.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — Villa & Waterfront", desc: "Ảnh AI giới thiệu villa sang trọng và cảnh biển Destin." },
    { id: 12, type: "image", thumb: "/thumbnails/t98-signs.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "T98 Rehab — 5 Signs After Accident", desc: "Thiết kế ảnh giáo dục về 5 dấu hiệu sau tai nạn xe cho T98 Rehab & Chiropractic." },
    { id: 13, type: "image", thumb: "/thumbnails/t98-injury.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "T98 Rehab — Delayed Injuries", desc: "Ảnh cảnh báo về chấn thương muộn sau tai nạn — thiết kế cho chiến dịch marketing T98." },
    { id: 14, type: "image", thumb: "/thumbnails/t98-exam.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "T98 Rehab — Exam Results", desc: "Thiết kế minh họa kết quả khám chuyên sâu cho bệnh nhân chấn thương cột sống." },
    { id: 15, type: "image", thumb: "/thumbnails/t98-recovery.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "T98 Rehab — Recovery Progress", desc: "Infographic theo dõi tiến trình phục hồi với thang đo đau và biên độ vận động." },
    { id: 16, type: "image", thumb: "/thumbnails/miami-vice-water.png", badge: "AI Visual", badgeClass: "type-image", cat: "AI VISUAL · 2026", name: "Miami Vice — On The Water", desc: "Thiết kế lifestyle quảng cáo trải nghiệm du thuyền tại Destin." },
    { id: 5, type: "web", thumbClass: "thumb-5", badge: "Website", badgeClass: "type-web", cat: "Web Design · 2024", name: "Portfolio Website — Tiến Đạt", desc: "Dark cinematic portfolio website, xây dựng bằng Next.js + Vercel.", link: "#" },
    { id: 6, type: "video", thumbClass: "thumb-6", badge: "Video", badgeClass: "type-video", cat: "Travel · 2024", name: "San Francisco Travel Vlog", desc: "Travel vlog cinematic cho Vietnamese-American creator tại San Francisco.", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  ];

  const openModal = (serviceKey) => {
    const data = modalData[serviceKey];
    setModalService(data);
    setModalServiceKey(serviceKey);
    setActiveFilter(data.defaultFilter);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = '';
  };

  const openVideo = (url) => {
    setVideoUrl(url + '?autoplay=1');
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoUrl('');
    setVideoOpen(false);
  };

  const filteredProjects = projects.filter(p => activeFilter === 'all' || p.type === activeFilter);
  const imageProjects = projects.filter(p => p.type === 'image');

  const openGallery = (projectId) => {
    const idx = imageProjects.findIndex(p => p.id === projectId);
    setGalleryIndex(idx >= 0 ? idx : 0);
    setGalleryOpen(true);
  };

  const galleryPrev = () => setGalleryIndex(i => (i - 1 + imageProjects.length) % imageProjects.length);
  const galleryNext = () => setGalleryIndex(i => (i + 1) % imageProjects.length);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') { if (galleryOpen) { setGalleryOpen(false); return; } closeVideo(); closeModal(); }
      if (galleryOpen && e.key === 'ArrowLeft') galleryPrev();
      if (galleryOpen && e.key === 'ArrowRight') galleryNext();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [galleryOpen]);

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

        /* service-card styles moved to section-level <style> */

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
          .svc-grid { grid-template-columns: 1fr !important; }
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
        <style>{`
          .svc-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1px;
            background: rgba(255,255,255,0.07);
            border: 1px solid rgba(255,255,255,0.07);
            margin-bottom: 32px;
          }
          @media (max-width: 768px) {
            .svc-grid { grid-template-columns: 1fr !important; }
          }
          .svc-card {
            background: #080808;
            padding: 44px 36px 40px;
            position: relative;
            overflow: hidden;
            transition: background 0.35s ease;
            cursor: pointer;
          }
          .svc-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 2px;
            background: #3ddc84;
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 0.4s ease;
          }
          .svc-card:hover::before { transform: scaleX(1); }
          .svc-card::after {
            content: '';
            position: absolute;
            inset: 0;
            background: rgba(61,220,132,0.08);
            opacity: 0;
            transition: opacity 0.35s ease;
            pointer-events: none;
          }
          .svc-card:hover::after { opacity: 1; }
          .svc-card:hover { background: #0d0d0d; }
          .svc-card:hover .svc-arrow-btn {
            background: #3ddc84;
            color: #080808;
            border-color: #3ddc84;
            box-shadow: 0 0 20px rgba(61,220,132,0.3);
          }

          .modal-overlay-svc {
            position: fixed;
            inset: 0;
            background: rgba(4,4,4,0.92);
            backdrop-filter: blur(12px);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.35s ease;
          }
          .modal-overlay-svc.active {
            opacity: 1;
            pointer-events: all;
          }
          .modal-box {
            background: #0d0d0d;
            border: 1px solid rgba(255,255,255,0.07);
            width: 100%;
            max-width: 960px;
            max-height: 88vh;
            overflow-y: auto;
            position: relative;
            transform: translateY(32px) scale(0.97);
            transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
            scrollbar-width: thin;
            scrollbar-color: rgba(61,220,132,0.2) transparent;
          }
          .modal-overlay-svc.active .modal-box {
            transform: translateY(0) scale(1);
          }
          .modal-box::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 2px;
            background: linear-gradient(to right, #3ddc84, transparent);
          }

          .modal-filter-tab {
            font-family: 'Space Mono', monospace;
            font-size: 11px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: rgba(240,237,230,0.45);
            padding: 16px 24px;
            cursor: pointer;
            border: none;
            border-bottom: 2px solid transparent;
            background: none;
            transition: all 0.25s;
            user-select: none;
          }
          .modal-filter-tab:hover { color: #f0ede6; }
          .modal-filter-tab.active {
            color: #3ddc84;
            border-bottom-color: #3ddc84;
          }

          .proj-item {
            background: #080808;
            border: 1px solid rgba(255,255,255,0.07);
            overflow: hidden;
            cursor: pointer;
            transition: border-color 0.3s, transform 0.3s;
          }
          .proj-item:hover {
            border-color: rgba(61,220,132,0.25);
            transform: translateY(-2px);
          }
          .proj-item:hover .proj-thumb img {
            opacity: 0.9;
            transform: scale(1.04);
          }
          .proj-item:hover .play-ov { opacity: 1; }
          .proj-item:hover .play-circle { background: #3ddc84; color: #080808; }

          .proj-thumb {
            position: relative;
            aspect-ratio: 16/9;
            overflow: hidden;
            background: #111;
          }
          .proj-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0.75;
            transition: opacity 0.4s, transform 0.5s;
          }

          .play-ov {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s;
            background: rgba(0,0,0,0.35);
          }
          .play-circle {
            width: 52px; height: 52px;
            border: 2px solid #3ddc84;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #3ddc84;
            font-size: 18px;
            padding-left: 4px;
            backdrop-filter: blur(4px);
            background: rgba(8,8,8,0.6);
            transition: background 0.2s, color 0.2s;
          }

          .type-video { background: rgba(61,220,132,0.15); color: #3ddc84; border: 1px solid rgba(61,220,132,0.3); }
          .type-image { background: rgba(255,255,255,0.08); color: rgba(240,237,230,0.7); border: 1px solid rgba(255,255,255,0.12); }
          .type-web   { background: rgba(100,160,255,0.12); color: #7eb8ff; border: 1px solid rgba(100,160,255,0.25); }

          .thumb-1 { background-image: url(/thumbnails/bee-construction.jpg); background-size: cover; background-position: center; }
          .thumb-2 { background-image: url(/thumbnails/dang-law.jpg); background-size: cover; background-position: center; }
          .thumb-3 { background-image: url(/thumbnails/explorer.jpg); background-size: cover; background-position: center; }
          .thumb-4 { background: linear-gradient(135deg, #1a0f0d 0%, #2a1a15 100%); }
          .thumb-5 { background: linear-gradient(135deg, #0f0d1a 0%, #1a152a 100%); }
          .thumb-6 { background: linear-gradient(135deg, #0d1a18 0%, #152a25 100%); }

          .video-lb {
            position: fixed;
            inset: 0;
            background: rgba(2,2,2,0.97);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
          }
          .video-lb.active {
            opacity: 1;
            pointer-events: all;
          }
        `}</style>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <FadeIn>
              <div className="section-label" style={{ justifyContent: "center" }}>Dịch Vụ</div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="section-title">Dịch Vụ <span style={{ color: "#3ddc84", fontStyle: "italic", fontWeight: 400 }}>Của Tôi</span></h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p style={{ fontSize: 15, color: "rgba(240,237,230,0.45)", maxWidth: 400, margin: "16px auto 0", lineHeight: 1.7, fontWeight: 300 }}>
                Giải pháp sáng tạo cho mọi nhu cầu nội dung.
              </p>
            </FadeIn>
          </div>

          {/* SERVICE CARDS GRID */}
          <FadeIn>
            <div className="svc-grid">
              {[
                { key: "video", num: "01", name: "Dựng Video", desc: "Sản xuất video ngắn cho mạng xã hội, phim thương hiệu và video quảng cáo chất lượng cao.", count: 12 },
                { key: "ai", num: "02", name: "Ảnh", desc: "Ứng dụng AI tạo hình ảnh và video chân thực cho các chiến dịch marketing.", count: 11 },
                { key: "web", num: "03", name: "Thiết Kế Website", desc: "Thiết kế và phát triển website chuyên nghiệp, hiện đại, tối ưu trải nghiệm người dùng.", count: 5 },
              ].map((s) => (
                <div key={s.key} className="svc-card" onClick={() => openModal(s.key)}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", color: "rgba(61,220,132,0.5)", marginBottom: 28, position: "relative", zIndex: 1 }}>{s.num}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 700, color: "#f0ede6", marginBottom: 14, lineHeight: 1.2, position: "relative", zIndex: 1 }}>{s.name}</div>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(240,237,230,0.45)", fontWeight: 300, marginBottom: 32, position: "relative", zIndex: 1 }}>{s.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", color: "rgba(240,237,230,0.45)" }}>
                      <span style={{ color: "#3ddc84", fontSize: 13 }}>{s.count}</span> dự án
                    </div>
                    <div className="svc-arrow-btn" style={{ width: 38, height: 38, border: "1px solid rgba(61,220,132,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#3ddc84", fontSize: 16, transition: "all 0.3s ease", flexShrink: 0 }}>→</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* CTA LINE */}
          <FadeIn delay={0.3}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: "0.12em", color: "rgba(240,237,230,0.45)", textAlign: "center", paddingTop: 8 }}>
              Bạn cần dịch vụ nào? →{" "}
              <span onClick={() => scrollTo("contact")} style={{ color: "#3ddc84", cursor: "pointer", borderBottom: "1px solid rgba(61,220,132,0.3)", paddingBottom: 1, transition: "border-color 0.3s" }}>Liên Hệ Ngay</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SERVICE MODAL */}
      <div className={`modal-overlay-svc${modalOpen ? ' active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal-box">
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "36px 40px 28px", borderBottom: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 0, background: "#0d0d0d", zIndex: 10 }}>
            <div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: "#3ddc84", marginBottom: 8 }}>{modalService?.label}</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 700, color: "#f0ede6" }}>{modalService?.title}</div>
            </div>
            <button onClick={closeModal} style={{ width: 40, height: 40, border: "1px solid rgba(255,255,255,0.07)", background: "none", color: "rgba(240,237,230,0.45)", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.25s", marginTop: 4 }}>✕</button>
          </div>

          <div style={{ display: "flex", gap: 0, padding: "0 40px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            {[["all", "Tất Cả"], ["video", "Video"], ["image", "AI Visual"], ["web", "Website"]]
              .filter(([key]) => {
                const filterMap = { video: "video", ai: "image", web: "web" };
                return key === filterMap[modalServiceKey];
              })
              .map(([key, label]) => (
              <button key={key} className={`modal-filter-tab${activeFilter === key ? ' active' : ''}`} onClick={() => setActiveFilter(key)}>{label}</button>
            ))}
          </div>

          <div style={{ padding: "36px 40px 40px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
              {filteredProjects.map((p) => (
                <div key={p.id} className="proj-item" onClick={() => { if (p.videoUrl) openVideo(p.videoUrl); else if (p.type === 'image') openGallery(p.id); }}>
                  <div className={`proj-thumb ${p.thumbClass || ''}`} style={p.thumb ? { backgroundImage: `url(${p.thumb})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
                    <span style={{ position: "absolute", top: 12, left: 12, fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", padding: "5px 10px", zIndex: 2 }} className={p.badgeClass}>{p.badge}</span>
                    <div className="play-ov">
                      <div className="play-circle" style={p.type !== 'video' ? { fontSize: p.type === 'web' ? 16 : 20, paddingLeft: 0 } : {}}>
                        {p.type === 'video' ? '▶' : p.type === 'web' ? '↗' : '⊕'}
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: "18px 20px 20px" }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#3ddc84", marginBottom: 6, opacity: 0.7 }}>{p.cat}</div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: 18, fontWeight: 700, color: "#f0ede6", marginBottom: 6, lineHeight: 1.25 }}>{p.name}</div>
                    <div style={{ fontSize: 13, color: "rgba(240,237,230,0.45)", lineHeight: 1.6, fontWeight: 300 }}>{p.desc}</div>
                    {p.link && (
                      <a href={p.link} onClick={(e) => e.stopPropagation()} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 12, fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#3ddc84", textDecoration: "none", borderBottom: "1px solid rgba(61,220,132,0.25)", paddingBottom: 2, transition: "border-color 0.2s" }}>Xem Live Site ↗</a>
                    )}
                  </div>
                </div>
              ))}
              {filteredProjects.length === 0 && (
                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: "0.15em", color: "rgba(240,237,230,0.45)" }}>
                  Không có dự án nào trong danh mục này.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* IMAGE GALLERY LIGHTBOX */}
      {galleryOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setGalleryOpen(false)}>
          {/* Close button */}
          <button onClick={() => setGalleryOpen(false)} style={{ position: "absolute", top: 20, right: 24, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.1)", color: "#fff", border: "none", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s", zIndex: 10 }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}>✕</button>

          {/* Left arrow */}
          <button onClick={(e) => { e.stopPropagation(); galleryPrev(); }} style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)", width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,0.1)", color: "#fff", border: "none", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s", zIndex: 10 }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}>‹</button>

          {/* Main image */}
          <img src={imageProjects[galleryIndex]?.thumb} alt={imageProjects[galleryIndex]?.name} onClick={(e) => e.stopPropagation()} style={{ maxWidth: "85vw", maxHeight: "85vh", objectFit: "contain", borderRadius: 4 }} />

          {/* Right arrow */}
          <button onClick={(e) => { e.stopPropagation(); galleryNext(); }} style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,0.1)", color: "#fff", border: "none", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s", zIndex: 10 }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}>›</button>

          {/* Counter */}
          <div style={{ position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)", fontSize: 14, color: "rgba(255,255,255,0.5)", fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>{galleryIndex + 1} / {imageProjects.length}</div>

          {/* Thumbnail strip */}
          <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, maxWidth: "90vw", overflowX: "auto", padding: "8px 12px", background: "rgba(0,0,0,0.5)", borderRadius: 12 }}>
            {imageProjects.map((p, i) => (
              <img key={p.id} src={p.thumb} alt={p.name} onClick={() => setGalleryIndex(i)} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 6, cursor: "pointer", opacity: i === galleryIndex ? 1 : 0.4, border: i === galleryIndex ? "2px solid #4ADE80" : "2px solid transparent", transition: "all 0.2s", flexShrink: 0 }} />
            ))}
          </div>
        </div>
      )}

      {/* VIDEO LIGHTBOX */}
      <div className={`video-lb${videoOpen ? ' active' : ''}`} onClick={closeVideo}>
        <div style={{ width: "100%", maxWidth: 900, position: "relative" }} onClick={(e) => e.stopPropagation()}>
          <button onClick={closeVideo} style={{ position: "absolute", top: -48, right: 0, fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", color: "rgba(240,237,230,0.45)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "color 0.2s" }}>✕ &nbsp;Đóng</button>
          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, background: "#000", border: "1px solid rgba(255,255,255,0.07)" }}>
            {videoOpen && (
              <iframe src={videoUrl} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} frameBorder="0" allowFullScreen allow="autoplay; fullscreen; picture-in-picture" />
            )}
          </div>
        </div>
      </div>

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
              {["Dựng Video", "Ảnh", "Thiết Kế Website"].map(s => (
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
