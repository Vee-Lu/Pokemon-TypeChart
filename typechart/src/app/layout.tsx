import type { Metadata, Viewport } from "next";
import { Nunito, Pixelify_Sans, Russo_One } from "next/font/google";
import "./globals.css";

const display = Russo_One({
  variable: "--font-russo",
  subsets: ["latin"],
  weight: "400",
});

const body = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const pixel = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PokeTypes",
  description:
    "Pick one or two Pokémon types and see which types hit them for 2× or 4× damage.",
};

export const viewport: Viewport = {
  themeColor: "#0b1026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Browser extensions add attributes to <html> before React loads.
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${pixel.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
