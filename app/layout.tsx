import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Aditya | Computer Science Portfolio",
  description:
    "A cinematic, futuristic personal portfolio for a Computer Science student, full-stack developer, and AI enthusiast.",
  keywords: ["portfolio", "computer science", "full stack developer", "AI enthusiast"],
  openGraph: {
    title: "Aditya | Computer Science Portfolio",
    description: "Design. Develop. Create.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>{children}</body>
    </html>
  );
}
