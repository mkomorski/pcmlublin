import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Slider } from "@/components/Slider";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PCM Oddział w Lublinie",
  description: "Polskie Centrum Mediacji Oddział w Lublinie",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={lato.variable}>
      <body className={lato.className}>
        <Header />
        <Slider />
        <div id="mid">
          <Sidebar />
          <div id="right">{children}</div>
        </div>
        <Footer />
      </body>
    </html>
  );
}
