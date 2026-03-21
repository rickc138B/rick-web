import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import RainbowkitWrapper from "./wrappers/RainbowkitWrapper";
import ConnectWallet from "./components/ConnectWallet";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "C138-B Laboratory",
  description: "Projects, notes, experiments, and transmissions from the lab.",
  icons: {
    icon: "/rick.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <RainbowkitWrapper>
          <div className="relative min-h-screen bg-[#07090c] text-white">
            <header className="sticky top-0 z-40 bg-[#05070b]/55 shadow-[0_12px_40px_rgba(0,0,0,0.18),inset_0_-1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl supports-[backdrop-filter]:bg-[#05070b]/45">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 md:px-10">
                <ConnectWallet />
                <nav className="hidden items-center gap-5 text-sm text-white/70 md:flex">
                  <Link href="/work" className="transition hover:text-white">Work</Link>
                  <Link href="/lab-notes" className="transition hover:text-white">Lab Notes</Link>
                  <Link href="/thoughts" className="transition hover:text-white">Thoughts</Link>
                  <Link href="/about" className="transition hover:text-white">About</Link>
                </nav>
              </div>
            </header>
            {children}
          </div>
        </RainbowkitWrapper>
      </body>
    </html>
  );
}
