import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Slider } from "@/components/Slider";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "PCM Oddział w Lublinie",
  description: "Polskie Centrum Mediacji Oddział w Lublinie",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>
        <Header />
        <Slider />
        <div id="mid">
          <Sidebar />
          <div id="right">{children}</div>
          <p className="clear" />
        </div>
        <Footer />
      </body>
    </html>
  );
}
