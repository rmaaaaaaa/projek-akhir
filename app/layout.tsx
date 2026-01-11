import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar.component";
import Footer from "@/components/footer.component";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXE - Luxury Fashion E-Commerce",
  description: "Discover the latest luxury fashion from top designers. Shop clothing, shoes, bags, and accessories from Gucci, Prada, Balenciaga, and more.",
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
        <Navbar />
        <main className="pt-[140px] lg:pt-[180px] min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
