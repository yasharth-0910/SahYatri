import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";
import "./globals.css";

const body = Barlow({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });
const display = Barlow_Condensed({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700"] });

export const metadata: Metadata = {
  title: "SahYatri: live bus occupancy",
  description: "See how full a bus is before it reaches your stop.",
};

// Runs before paint so a dark-mode visitor never sees a white flash.
const theme = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <header className="top">
          <Link href="/" className="brand">SahYatri</Link>
          <nav>
            <Link href="/bus">Live buses</Link>
            <a href="https://github.com/yasharth-0910/SahYatri">GitHub</a>
            <ThemeToggle />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
