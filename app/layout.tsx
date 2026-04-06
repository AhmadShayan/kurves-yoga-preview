import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kurves-yoga-preview.vercel.app"),
  title: "Kurves Yoga & Fitness — Model Town, Lahore",
  description:
    "A sanctuary for yoga and mindful fitness in Model Town, Lahore. 4.9★ rated by 205 students. Traditional & modern yoga, meditation, and personal training.",
  openGraph: {
    title: "Kurves Yoga & Fitness — Model Town, Lahore",
    description:
      "4.9★ rated yoga studio in Model Town. A calm, welcoming space for every body.",
    images: ["/photos/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
