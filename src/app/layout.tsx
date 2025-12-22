import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/providers";
import { Header } from "@/components/layout/header";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DMGr - Game Build Guides & Tier Lists",
  description:
    "Create, share, and discover the best builds for Path of Exile 2 and more. Interactive build planners, tier lists, and community guides.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-[#2D2437]`}>
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
