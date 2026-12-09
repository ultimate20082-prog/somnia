import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer"; // <- Добавили импорт

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "SOMNIA — наука о сне и сновидениях",
  description: "SOMNIA — научно-популярный портал о сне, сновидениях и нейронауке.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      {/* Добавили flex и min-h-screen, чтобы подвал всегда был внизу страницы */}
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow"> {/* main нужен для семантики */}
          {children}
        </main>
        <Footer /> {/* <- Добавили подвал */}
      </body>
    </html>
  );
}