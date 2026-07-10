import type { Metadata } from "next";
import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import BackgroundEffects from "@/components/background/BackgroundEffects";
import StarField from "@/components/background/StarField";
import { Analytics } from "@vercel/analytics/next";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Nova Aerospace",
  description: "Engineering Tomorrow Beyond Earth",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} bg-[#020617] text-white`}
      >
        <BackgroundEffects />
        <StarField />
        {children}
        <Analytics />
      </body>
    </html>
  );
}