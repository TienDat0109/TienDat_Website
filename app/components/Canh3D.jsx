"use client";

// Hai cảnh 3D viết bằng code (three.js), chuyển động lặp liên tục, tông điện ảnh tối:
//   <CanhRobot />  : robot AI đang dựng video (mảng AI Video)
//   <CanhLaptop /> : laptop trên bàn, trang web trên màn hình tự cuộn (mảng Website)
// Chỉ vẽ khi khung đang hiện trên màn hình để trang nhẹ.

import { useEffect, useRef } from "react";

const ANH_VIDEO = [
  "/video-anh-bia/dang-man-v2.jpg",
  "/video-anh-bia/video-0728b.jpg",
  "/video-anh-bia/miami-vice-42.jpg",
  "/video-anh-bia/video-0310.jpg",
  "/video-anh-bia/dlg-ad-2.jpg",
  "/video-anh-bia/video-0728.jpg",
  "/video-anh-bia/miami-vice-43.jpg",
];
const ANH_WEB = "/website/trang-dai.jpg"; // ảnh chụp cả trang web, cuộn trên màn laptop

// ---------- khung dùng chung: tạo renderer, đổi cỡ, chỉ chạy khi đang hiện ----------
function useCanh(taoCanh) {
  const khung = useRef(null);

  useEffect(() => {
    let huy = false;
    let donDep = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (huy || !khung.current) return;
      const el = khung.current;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setClearColor(0x050608, 1);
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050608, 0.09);
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

      const capNhat = taoCanh({ THREE, RoundedBoxGeometry, scene, camera, renderer });

      const doiCo = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      doiCo();
      const ro = new ResizeObserver(doiCo);
      ro.observe(el);

      let dangHien = false;
      const io = new IntersectionObserver(([e]) => (dangHien = e.isIntersecting), { rootMargin: "100px" });
      io.observe(el);

      const giam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dongHo = new THREE.Clock();
      let raf = 0;
      const chay = () => {
        raf = requestAnimationFrame(chay);
        if (!dangHien) return;
        const t = giam ? 2 : dongHo.getElapsedTime();
        capNhat(t);
        renderer.render(scene, camera);
      };
      chay();

      donDep = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        scene.traverse((o) => {
          o.geometry?.dispose?.();
          const m = o.material;
          (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => {
            x.map?.dispose?.();
            x.dispose?.();
          });
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      huy = true;
      donDep();
    };
  }, [taoCanh]);

  return khung;
}

// lớp phủ điện ảnh: tối 4 góc + hạt phim
function LopDienAnh() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: "radial-gradient(ellipse 75% 70% at 50% 45%, transparent 45%, rgba(0,0,0,.75) 100%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
}

function KhungCanh({ taoCanh, nhan }) {
  const khung = useCanh(taoCanh);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050608]">
      <div ref={khung} className="absolute inset-0" />
      <LopDienAnh />
      {nhan && (
        <span className="absolute bottom-3 left-3 z-20 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 backdrop-blur-sm">
          {nhan}
        </span>
      )}
    </div>
  );
}

// =====================================================================
// CẢNH 1: ROBOT AI ĐANG DỰNG VIDEO
// =====================================================================
function taoCanhRobot({ THREE, RoundedBoxGeometry, scene, camera }) {
  const nap = new THREE.TextureLoader();
  const kim = (mau, nham = 0.35, kimLoai = 0.6) => new THREE.MeshStandardMaterial({ color: mau, roughness: nham, metalness: kimLoai });

  // ánh sáng: đèn chính rọi xiên từ trái, viền hồng phía sau, ánh xanh từ màn hình
  scene.add(new THREE.AmbientLight(0x8890a0, 0.12));
  const den = new THREE.SpotLight(0xffe2c4, 55, 18, Math.PI / 7, 0.55, 1.6);
  den.position.set(-3.2, 4.2, 3);
  den.castShadow = true;
  den.shadow.mapSize.set(1024, 1024);
  den.shadow.bias = -0.0004;
  scene.add(den);
  den.target.position.set(0, 0.6, 0);
  scene.add(den.target);
  const vien = new THREE.PointLight(0xf75981, 14, 8, 1.6);
  vien.position.set(2.2, 2.4, -2.2);
  scene.add(vien);
  const anhManHinh = new THREE.PointLight(0x5fd4ff, 6, 5, 1.8);
  anhManHinh.position.set(0.9, 1.3, 1.2);
  scene.add(anhManHinh);

  // sàn bóng tối
  const san = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: 0x0b0c0f, roughness: 0.38, metalness: 0.5 }));
  san.rotation.x = -Math.PI / 2;
  san.receiveShadow = true;
  scene.add(san);

  // ---- robot ----
  const robot = new THREE.Group();
  scene.add(robot);
  const vo = kim(0xe9ebef, 0.28, 0.35);
  const voToi = kim(0x24262c, 0.4, 0.7);

  const than = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.95, 0.7, 6, 0.28), vo);
  than.position.y = 0.95;
  than.castShadow = true;
  robot.add(than);
  // ngực có đèn nhịp
  const tim = new THREE.Mesh(new THREE.CircleGeometry(0.09, 32), new THREE.MeshBasicMaterial({ color: 0xf0c255 }));
  tim.position.set(0, 1.02, 0.352);
  robot.add(tim);

  const dau = new THREE.Group();
  dau.position.set(0, 1.78, 0);
  robot.add(dau);
  const soDau = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.85, 0.85, 6, 0.3), vo);
  soDau.castShadow = true;
  dau.add(soDau);
  const matKinh = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.5, 0.1, 4, 0.18), new THREE.MeshStandardMaterial({ color: 0x07080c, roughness: 0.08, metalness: 0.9 }));
  matKinh.position.set(0, 0, 0.4);
  dau.add(matKinh);
  const vatLieuMat = new THREE.MeshBasicMaterial({ color: 0x7fe3ff });
  const mat = [-0.2, 0.2].map((x) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.1, 4, 12), vatLieuMat);
    m.position.set(x, 0.02, 0.46);
    dau.add(m);
    return m;
  });
  const anTen = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 8), voToi);
  anTen.position.set(0, 0.56, 0);
  dau.add(anTen);
  const bongAnTen = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf75981 }));
  bongAnTen.position.set(0, 0.74, 0);
  dau.add(bongAnTen);
  [-0.6, 0.6].forEach((x) => {
    const tai = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 24), voToi);
    tai.rotation.z = Math.PI / 2;
    tai.position.set(x, 0, 0);
    dau.add(tai);
  });

  // tay: tay phải đưa lên chạm màn hình, tay trái cầm bút điều khiển
  const taoTay = (ben) => {
    const vai = new THREE.Group();
    vai.position.set(0.58 * ben, 1.25, 0);
    const canh = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.42, 4, 12), vo);
    canh.position.y = -0.28;
    canh.castShadow = true;
    vai.add(canh);
    const ban = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), voToi);
    ban.position.y = -0.6;
    vai.add(ban);
    robot.add(vai);
    return vai;
  };
  const tayPhai = taoTay(1);
  const tayTrai = taoTay(-1);

  // đế bay (robot lơ lửng) + vòng sáng dưới chân
  const de = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.22, 24), voToi);
  de.position.y = 0.35;
  robot.add(de);
  const vongSang = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.55, 48), new THREE.MeshBasicMaterial({ color: 0xf0c255, transparent: true, opacity: 0.35 }));
  vongSang.rotation.x = -Math.PI / 2;
  vongSang.position.y = 0.01;
  scene.add(vongSang);

  robot.position.set(-0.55, 0, 0);
  robot.rotation.y = 0.45;

  // ---- màn hình dựng video lơ lửng: khung video dọc + timeline ----
  const banDung = new THREE.Group();
  banDung.position.set(0.95, 1.45, 0.55);
  banDung.rotation.y = -0.55;
  scene.add(banDung);

  const kinh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 1.25),
    new THREE.MeshBasicMaterial({ color: 0x5fd4ff, transparent: true, opacity: 0.06, side: THREE.DoubleSide }),
  );
  banDung.add(kinh);
  const vienKinh = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.55, 1.25)),
    new THREE.LineBasicMaterial({ color: 0x7fe3ff, transparent: true, opacity: 0.55 }),
  );
  banDung.add(vienKinh);

  // khung video dọc đang phát (đổi ảnh bìa theo vòng lặp)
  const anh = ANH_VIDEO.map((p) => {
    const tx = nap.load(p);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  });
  const vatLieuPhim = new THREE.MeshBasicMaterial({ map: anh[0], transparent: true, opacity: 0.95, side: THREE.DoubleSide });
  const phim = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.75), vatLieuPhim);
  phim.position.set(-0.45, 0.13, 0.01);
  banDung.add(phim);

  // timeline: các đoạn clip trượt qua đầu phát
  const timeline = new THREE.Group();
  timeline.position.set(0.15, -0.42, 0.02);
  banDung.add(timeline);
  const mauClip = [0xf75981, 0xf0c255, 0x7fe3ff, 0xb48cff];
  const clip = [];
  for (let hang = 0; hang < 3; hang++) {
    for (let i = 0; i < 6; i++) {
      const dai = 0.12 + ((i * 37 + hang * 13) % 7) * 0.025;
      const c = new THREE.Mesh(
        new THREE.PlaneGeometry(dai, 0.06),
        new THREE.MeshBasicMaterial({ color: mauClip[(i + hang) % 4], transparent: true, opacity: 0.85 }),
      );
      c.userData = { goc: i * 0.24 + hang * 0.07, hang };
      c.position.y = -hang * 0.085;
      timeline.add(c);
      clip.push(c);
    }
  }
  const dauPhat = new THREE.Mesh(new THREE.PlaneGeometry(0.008, 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  dauPhat.position.set(0, -0.085, 0.01);
  timeline.add(dauPhat);

  // các ô ảnh nhỏ (thư viện cảnh) bên phải khung phim
  const oNho = [];
  for (let i = 0; i < 6; i++) {
    const o = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.2),
      new THREE.MeshBasicMaterial({ map: anh[(i + 2) % anh.length], transparent: true, opacity: 0.8 }),
    );
    o.position.set(0.05 + (i % 3) * 0.24, 0.32 - Math.floor(i / 3) * 0.26, 0.01);
    banDung.add(o);
    oNho.push(o);
  }

  // dải phim cong bay vòng phía sau
  const daiPhim = new THREE.Group();
  daiPhim.position.set(-0.3, 1.5, -1.6);
  scene.add(daiPhim);
  const theDaiPhim = [];
  for (let i = 0; i < 12; i++) {
    const t = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.74),
      new THREE.MeshStandardMaterial({ map: anh[i % anh.length], roughness: 0.6, metalness: 0.1, emissive: 0x111111 }),
    );
    theDaiPhim.push(t);
    daiPhim.add(t);
  }

  // bụi sáng lơ lửng trong luồng đèn
  const soHat = 160;
  const viTriHat = new Float32Array(soHat * 3);
  for (let i = 0; i < soHat; i++) {
    viTriHat[i * 3] = (Math.random() - 0.5) * 6;
    viTriHat[i * 3 + 1] = Math.random() * 3.5;
    viTriHat[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  const hinhHat = new THREE.BufferGeometry();
  hinhHat.setAttribute("position", new THREE.BufferAttribute(viTriHat, 3));
  const hat = new THREE.Points(hinhHat, new THREE.PointsMaterial({ color: 0xffe2c4, size: 0.018, transparent: true, opacity: 0.55 }));
  scene.add(hat);

  return (t) => {
    // robot bay nhẹ, đầu nghiêng nhìn màn hình, mắt chớp
    robot.position.y = Math.sin(t * 1.4) * 0.06;
    dau.rotation.y = -0.35 + Math.sin(t * 0.6) * 0.12;
    dau.rotation.z = Math.sin(t * 0.8) * 0.04;
    const chop = (t % 4.2) < 0.12 ? 0.15 : 1;
    mat.forEach((m) => (m.scale.y = chop));
    bongAnTen.material.color.setHSL(0.94, 0.9, 0.55 + Math.sin(t * 4) * 0.12);
    tim.scale.setScalar(1 + Math.sin(t * 3) * 0.12);
    tayPhai.rotation.z = 1.9 + Math.sin(t * 1.6) * 0.15; // giơ tay chạm màn hình
    tayPhai.rotation.x = -0.5 + Math.sin(t * 2.2) * 0.1;
    tayTrai.rotation.z = -0.35 + Math.sin(t * 1.3) * 0.08;
    vongSang.material.opacity = 0.25 + Math.sin(t * 1.4) * 0.1;

    // màn hình: đổi cảnh mỗi 1,6 giây, timeline trượt
    vatLieuPhim.map = anh[Math.floor(t / 1.6) % anh.length];
    const tron = (t % 1.6) / 1.6;
    phim.scale.setScalar(0.96 + Math.min(tron * 4, 1) * 0.04);
    clip.forEach((c) => {
      let x = ((c.userData.goc - t * 0.18) % 1.44 + 1.44) % 1.44 - 0.72;
      c.position.x = x;
      c.material.opacity = Math.abs(x) > 0.6 ? 0.25 : 0.85;
    });
    banDung.position.y = 1.45 + Math.sin(t * 1.1) * 0.04;
    oNho.forEach((o, i) => (o.material.opacity = 0.55 + Math.sin(t * 2 + i) * 0.25));

    // dải phim quay vòng chậm
    theDaiPhim.forEach((m, i) => {
      const g = (i / theDaiPhim.length) * Math.PI * 2 + t * 0.18;
      m.position.set(Math.cos(g) * 2.3, Math.sin(g * 2) * 0.15, Math.sin(g) * 0.9);
      m.rotation.y = -g + Math.PI / 2;
    });

    hat.rotation.y = t * 0.02;
    hat.position.y = Math.sin(t * 0.3) * 0.1;

    // máy quay đung đưa nhẹ, lặp vòng
    const lui = 1 / Math.pow(Math.min(camera.aspect, 1), 0.85); // khung hẹp thì lùi máy ra
    camera.position.set(Math.sin(t * 0.25) * 0.5 + 0.25, 1.8 + Math.sin(t * 0.18) * 0.12, 6.6 * lui);
    camera.lookAt(0.2, 1.2, 0);
  };
}

// =====================================================================
// CẢNH 2: LAPTOP TRÊN BÀN, TRANG WEB TỰ CUỘN
// =====================================================================
function taoCanhLaptop({ THREE, RoundedBoxGeometry, scene, camera }) {
  const nap = new THREE.TextureLoader();

  scene.add(new THREE.AmbientLight(0x8890a0, 0.1));
  // đèn bàn rọi xiên từ trái (ánh vàng ấm)
  const denBan = new THREE.SpotLight(0xffd9a8, 40, 12, Math.PI / 6, 0.6, 1.5);
  denBan.position.set(-2.4, 3.2, 1.2);
  denBan.castShadow = true;
  denBan.shadow.mapSize.set(1024, 1024);
  denBan.shadow.bias = -0.0004;
  scene.add(denBan);
  denBan.target.position.set(0, 0.2, 0);
  scene.add(denBan.target);
  const vien = new THREE.PointLight(0xf75981, 8, 7, 1.6);
  vien.position.set(2.4, 2, -2);
  scene.add(vien);
  const anhManHinh = new THREE.PointLight(0x9fd8ff, 5, 3.5, 1.6);
  anhManHinh.position.set(0, 0.9, 0.6);
  scene.add(anhManHinh);

  // mặt bàn gỗ tối
  const ban = new THREE.Mesh(new THREE.BoxGeometry(9, 0.12, 5), new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.55, metalness: 0.15 }));
  ban.position.y = -0.06;
  ban.receiveShadow = true;
  scene.add(ban);

  // laptop
  const laptop = new THREE.Group();
  scene.add(laptop);
  const vo = new THREE.MeshStandardMaterial({ color: 0x3a3d44, roughness: 0.32, metalness: 0.85 });
  const thanMay = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.07, 1.5, 4, 0.03), vo);
  thanMay.position.y = 0.035;
  thanMay.castShadow = true;
  laptop.add(thanMay);
  const banPhim = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.62), new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.7 }));
  banPhim.rotation.x = -Math.PI / 2;
  banPhim.position.set(0, 0.072, -0.2);
  laptop.add(banPhim);
  // các phím nhỏ
  const phim = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.012, 0.1), new THREE.MeshStandardMaterial({ color: 0x24262c, roughness: 0.6 }), 14 * 5);
  let k = 0;
  const m4 = new THREE.Matrix4();
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 14; c++) {
      m4.makeTranslation(-0.85 + c * 0.13, 0.078, -0.44 + r * 0.12);
      phim.setMatrixAt(k++, m4);
    }
  laptop.add(phim);
  const touchpad = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.36), new THREE.MeshStandardMaterial({ color: 0x2c2f35, roughness: 0.4, metalness: 0.6 }));
  touchpad.rotation.x = -Math.PI / 2;
  touchpad.position.set(0, 0.072, 0.42);
  laptop.add(touchpad);

  // nắp màn hình (xoay quanh bản lề phía sau)
  const banLe = new THREE.Group();
  banLe.position.set(0, 0.07, -0.74);
  banLe.rotation.x = -0.22;
  laptop.add(banLe);
  const nap_ = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1.42, 0.05, 4, 0.03), vo);
  nap_.position.set(0, 0.71, 0);
  nap_.castShadow = true;
  banLe.add(nap_);
  const vien_ = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 1.34), new THREE.MeshBasicMaterial({ color: 0x050506 }));
  vien_.position.set(0, 0.71, 0.027);
  banLe.add(vien_);

  // màn hình: ảnh chụp cả trang web, cuộn dọc liên tục
  const tx = nap.load(ANH_WEB);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.wrapS = THREE.ClampToEdgeWrapping;
  tx.wrapT = THREE.RepeatWrapping;
  const tiLeManHinh = 1.25 / 2.0; // cao/rộng của màn
  const vatLieuManHinh = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false });
  const manHinh = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.25), vatLieuManHinh);
  manHinh.position.set(0, 0.73, 0.029);
  banLe.add(manHinh);
  let cuaSo = 0.12; // phần trang hiện trên màn (tính lại khi ảnh tải xong)
  tx.repeat.set(1, cuaSo);
  const capNhatTile = () => {
    if (!tx.image) return;
    const anhTiLe = tx.image.height / tx.image.width;
    cuaSo = Math.min(1, tiLeManHinh / anhTiLe);
    tx.repeat.set(1, cuaSo);
  };
  nap.manager.onLoad = capNhatTile;

  // ánh màn hình hắt nhẹ xuống bàn phím
  const hat_ = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1),
    new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.05 }),
  );
  hat_.rotation.x = -Math.PI / 2;
  hat_.position.set(0, 0.08, -0.25);
  laptop.add(hat_);

  laptop.rotation.y = -0.38;
  laptop.position.set(0.1, 0, 0);

  // đồ trên bàn: cốc cà phê, sổ, đèn bàn
  const coc = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.36, 32), new THREE.MeshStandardMaterial({ color: 0xe8e2d8, roughness: 0.4 }));
  coc.position.set(1.75, 0.18, 0.45);
  coc.castShadow = true;
  scene.add(coc);
  const quai = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 12, 24), coc.material);
  quai.position.set(1.93, 0.2, 0.45);
  scene.add(quai);
  const so = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.05, 1.2, 2, 0.02), new THREE.MeshStandardMaterial({ color: 0x2b1d17, roughness: 0.8 }));
  so.position.set(-1.9, 0.03, 0.55);
  so.rotation.y = 0.3;
  so.castShadow = true;
  scene.add(so);
  const butChi = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), new THREE.MeshStandardMaterial({ color: 0xf0c255, roughness: 0.5 }));
  butChi.rotation.set(Math.PI / 2, 0, 0.9);
  butChi.position.set(-1.8, 0.08, 0.5);
  scene.add(butChi);
  // đèn bàn
  const denGroup = new THREE.Group();
  denGroup.position.set(-2.3, 0, -0.8);
  scene.add(denGroup);
  const vatLieuDen = new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.35, metalness: 0.8 });
  const deDen = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.06, 32), vatLieuDen);
  deDen.position.y = 0.03;
  denGroup.add(deDen);
  const canDen = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.6, 12), vatLieuDen);
  canDen.position.set(0.15, 0.8, 0);
  canDen.rotation.z = -0.2;
  denGroup.add(canDen);
  const chaoDen = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.35, 32, 1, true), vatLieuDen);
  chaoDen.position.set(0.42, 1.55, 0.15);
  chaoDen.rotation.set(0.3, 0, -0.9);
  denGroup.add(chaoDen);
  const bong = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffe7c0 }));
  bong.position.set(0.5, 1.48, 0.2);
  denGroup.add(bong);

  // bụi sáng
  const soHat = 120;
  const pos = new Float32Array(soHat * 3);
  for (let i = 0; i < soHat; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 6;
    pos[i * 3 + 1] = Math.random() * 3;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }
  const hg = new THREE.BufferGeometry();
  hg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const hat = new THREE.Points(hg, new THREE.PointsMaterial({ color: 0xffe2c4, size: 0.016, transparent: true, opacity: 0.5 }));
  scene.add(hat);

  return (t) => {
    // trang web cuộn: dừng ở mỗi phần một chút rồi cuộn tiếp, hết trang thì quay lại đầu
    const chuKy = 18;
    const p = (t % chuKy) / chuKy;
    const buoc = 6;
    const b = Math.floor(p * buoc);
    const trong = (p * buoc) % 1;
    const muot = trong < 0.55 ? 0 : (1 - Math.cos(((trong - 0.55) / 0.45) * Math.PI)) / 2;
    const tienDo = (b + muot) / buoc; // 0..1
    tx.offset.y = 1 - cuaSo - tienDo * (1 - cuaSo);
    anhManHinh.intensity = 4.5 + Math.sin(t * 3) * 0.4;

    hat.rotation.y = t * 0.02;

    // máy quay đẩy vào chậm và lắc nhẹ, lặp vòng
    const lui = 1 / Math.pow(Math.min(camera.aspect, 1), 0.85);
    camera.position.set(Math.sin(t * 0.22) * 0.6 + 0.3, 1.55 + Math.sin(t * 0.17) * 0.08, (4.6 + Math.sin(t * 0.13) * 0.25) * lui);
    camera.lookAt(0, 0.62, -0.25);
  };
}

export function CanhRobot({ nhan }) {
  return <KhungCanh taoCanh={taoCanhRobot} nhan={nhan} />;
}

export function CanhLaptop({ nhan }) {
  return <KhungCanh taoCanh={taoCanhLaptop} nhan={nhan} />;
}
