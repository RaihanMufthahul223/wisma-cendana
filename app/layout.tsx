import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

/*
 * Font di-host sendiri dari app/fonts (sumber: Fontshare).
 * Hanya tiga bobot Sentient (300, 400, 500) dan dua bobot Switzer (400, 500)
 * sesuai design.md bagian 4.1 dan 4.2. Tidak ada bobot 600 ke atas.
 */
const sentient = localFont({
  src: [
    { path: "./fonts/sentient-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/sentient-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/sentient-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-sentient",
  display: "swap",
  preload: true,
  fallback: ["Newsreader", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const switzer = localFont({
  src: [
    { path: "./fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/switzer-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
  preload: true,
  fallback: ["Instrument Sans", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: "Wisma Cendana, 12 kamar di Sanggingan, Ubud",
  description:
    "Hotel butik 12 kamar di rumah Jawa tahun 1930, Jalan Raya Sanggingan, Ubud. Pesan langsung ke resepsionis.",
  applicationName: "Wisma Cendana",
  openGraph: {
    title: "Wisma Cendana, 12 kamar di Sanggingan, Ubud",
    description:
      "Hotel butik 12 kamar di rumah Jawa tahun 1930, Jalan Raya Sanggingan, Ubud. Pesan langsung ke resepsionis.",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={`${sentient.variable} ${switzer.variable}`}>
      <body>{children}</body>
    </html>
  );
}
