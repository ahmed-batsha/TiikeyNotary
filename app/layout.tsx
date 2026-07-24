import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavContainer from "@/components/Home/Navbar/NavContainer";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const font = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  // variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Notary landing page App",
  description:
    "A landing page for a notary service built with Next.js and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${font.className}   antialiased`}>
      <body className={` ${font.className}   antialiased bg-[#1f242c]`}>
        <NavContainer />
        {children}
      </body>
      <Footer />
      <ScrollToTop />
    </html>
  );
}
