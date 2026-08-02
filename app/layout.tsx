import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "끼리 아빠의 육아·부엌 — 콘텐츠 OS",
  description:
    "요리하는 예비 아빠의 육아·요리 블로그 콘텐츠와 수익화를 한곳에서. 글감 관리, 초안 프롬프트, 수익 트래커, 육아·요리·수익화 링크 허브, 실시간 시세.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E🍳%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#e9e2d4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
