import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/layout/Sidebar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Montana Logistics Dashboard",
  description: "Customer inventory and fulfillment tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        <div className="flex min-h-screen relative z-10">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
        
        {/* Ambient Glow Orbs for Premium Glassmorphism */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[150px] mix-blend-screen opacity-50" />
          <div className="absolute top-[40%] right-[-10%] w-[30%] h-[40%] bg-orange-700/10 rounded-full blur-[120px] mix-blend-screen opacity-40" />
        </div>
      </body>
    </html>
  );
}
