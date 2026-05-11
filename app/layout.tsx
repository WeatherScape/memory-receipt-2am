import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "深夜2時の記憶レシート",
  description:
    "午前2時だけ開く、記憶のコンビニ。いらない記憶を選ぶと、あなた専用のレシートが発行されます。",
  openGraph: {
    title: "深夜2時の記憶レシート",
    description:
      "いらない記憶、買い取ります。1〜3分で終わる深夜の短編ゲーム。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "深夜2時の記憶レシート",
    description:
      "午前2時だけ開く、記憶のコンビニ。あなた専用のレシートを受け取ってください。",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#05060A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
