import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Caveat, Bungee, Playfair_Display, Rubik } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { AmbientBackground, CustomCursor } from "@/components/Animations";
import { Sidebar, ScrollProgress, BackToTop } from "@/components/Navigation";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
});

/* Display faces for the ransom-note name in the hero. */
const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--font-bungee" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-playfair" });
const rubik = Rubik({ subsets: ["latin"], weight: ["900"], variable: "--font-rubik" });

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sushma-acharya.com.np"),
  title: {
    default: "Sushma Acharya",
    template: "%s · Sushma Acharya",
  },
  description:
    "Portfolio of Sushma Acharya, a Computer Engineering undergraduate at Kathmandu University and full stack developer building React, Next.js, Node.js, and FastAPI applications.",
  keywords: [
    "Sushma Acharya",
    "Full Stack Developer",
    "Software Engineer",
    "Kathmandu University",
    "Codavatar",
    "React Developer",
    "Next.js",
    "FastAPI",
    "Node.js",
    "Bhaktapur",
    "Nepal",
  ],
  authors: [{ name: "Sushma Acharya" }],
  creator: "Sushma Acharya",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sushma Acharya",
    description:
      "Computer Engineering undergraduate and full stack developer building web apps with React, Next.js, Node.js, FastAPI, and PostgreSQL.",
    siteName: "Sushma Acharya",
    images: [{ url: "/images/profile.jpg", width: 800, height: 800, alt: "Sushma Acharya" }],
  },
  twitter: {
    card: "summary",
    title: "Sushma Acharya",
    description:
      "Computer Engineering undergraduate and full stack developer building web apps with React, Next.js, Node.js, FastAPI, and PostgreSQL.",
    images: ["/images/profile.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${caveat.variable} ${bungee.variable} ${playfair.variable} ${rubik.variable} h-full`}
    >
      <body className="grain min-h-full bg-bg font-sans text-text-primary">
        <MotionConfig reducedMotion="user">
          <AmbientBackground />
          <CustomCursor />
          <ScrollProgress />
          <Sidebar />
          <div className="sm:pl-[116px]">{children}</div>
          <BackToTop />
        </MotionConfig>
      </body>
    </html>
  );
}