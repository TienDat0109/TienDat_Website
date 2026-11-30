import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nguyễn Tiến Đạt | Dựng video, AI Production, Website",
  description:
    "Portfolio của Nguyễn Tiến Đạt: dựng video, sản xuất hình ảnh và video bằng AI, thiết kế website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
