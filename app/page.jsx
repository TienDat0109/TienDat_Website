// Trang chủ mới (bản kết hợp Benjamen + Viraclip + Bubble).
// Trang cũ vẫn xem được ở địa chỉ /ban-cu.
// Muốn đổi thứ tự các phần: đổi thứ tự các dòng trong <main> bên dưới.

import MenuTrai from "./components/MenuTrai";
import DauTrang from "./components/DauTrang";
import DaiKhachHang from "./components/DaiKhachHang";
import GioiThieu from "./components/GioiThieu";
import ChuyenMon from "./components/ChuyenMon";
import DungVideo from "./components/DungVideo";
import XemVideo from "./components/XemVideo";
import AIProduction from "./components/AIProduction";
import WebsiteDaLam from "./components/WebsiteDaLam";
import DuAnTieuBieu from "./components/DuAnTieuBieu";
import CachLamViec from "./components/CachLamViec";
import CauHoi from "./components/CauHoi";
import LienHe from "./components/LienHe";
import CuoiTrang from "./components/CuoiTrang";

export default function TrangChu() {
  return (
    <div className="relative w-full">
      <MenuTrai />
      <XemVideo />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-0 px-4 md:px-8 lg:flex-row lg:gap-[36px] lg:px-16">
        {/* chừa chỗ cho menu cố định bên trái */}
        <div className="hidden w-[186px] flex-shrink-0 lg:flex" />
        <main className="w-full min-w-0 xl:w-[1090px]">
          <DauTrang />
          <DaiKhachHang />
          <GioiThieu />
          <ChuyenMon />
          <DungVideo />
          <AIProduction />
          <WebsiteDaLam />
          <DuAnTieuBieu />
          <CachLamViec />
          <CauHoi />
          <LienHe />
          <CuoiTrang />
        </main>
      </div>
    </div>
  );
}
