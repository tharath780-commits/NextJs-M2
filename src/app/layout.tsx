
import "./globals.css";
import { NavbarComponent } from "@/components/layout/navbar/NavbarComponent";
import { FooterComponent } from "@/components/layout/FooterComponent";
import type { Metadata } from "next";
import localFont from "next/font/local";

export const metadata: Metadata = {
  title: "Learn Next.js ",
  description: "Learn Next.js with me",
  icons: {
    icon:"/browser.png"
  },
};

const googleSans = localFont({
  src: "./fonts/google_san_font_mdium.ttf",
  variable: "--font-google-sans",
  display: "swap",
});

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${googleSans.variable} ${googleSans.className} h-full antialiased`}>
      <body className={`${googleSans.className} min-h-full font-sans`}>
        <NavbarComponent />
        {children}
        {modal}
        <FooterComponent />
      </body>
    </html>
  );
}
