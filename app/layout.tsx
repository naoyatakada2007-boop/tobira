import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOBIRA — 한국에서 일본 취업으로 가는 문",
  description:
    "도쿄·오사카·후쿠오카에서 일하는 한국인 선배와 1대1로 연결됩니다. 이력서, 面接, 비자, 회사 선택까지 — 세션당 ₩30,000부터.",
  keywords: ["일본취업", "일본 멘토", "한국인 일본 취업", "JLPT", "技人国", "日本就職"],
  openGraph: {
    title: "TOBIRA — 일본 취업 멘토 매칭",
    description: "현직 일본 직장인 선배와 1대1 매칭. AI로 미리 준비하고, 멘토에게 진짜 답을.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
