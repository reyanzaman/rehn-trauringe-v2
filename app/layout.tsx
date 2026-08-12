import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Geist } from "next/font/google";
import { headers } from "next/headers";
import type { CSSProperties } from "react";
import "./globals.css";

const designContract = `<!--
THESIS: The scroll-controlled ring opens an atelier journey; the page refuses the interchangeable luxury catalogue.
OWN-WORLD: Gallery white, warm paper, Rehn plum hairlines, editorial serif, precise sans labels, and borderless product photography.
STORY: Motion becomes sketch, sketch becomes material, material becomes discovery, expertise, selected makers, and a personal visit.
FIRST VIEWPORT: The preserved 100vw by 100vh ring film remains dominant beneath a lightweight architectural navigation.
FORM: A continuous jewellery-house atelier ledger shaped by the supplied brief; seed rehn-ring-scroll-02.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3001";
  const protocol =
    host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title: "Rehn Trauringe — Jewellery, Wedding Rings & Watches",
    description:
      "Discover wedding rings, fine jewellery, selected watches, and personal craftsmanship at Rehn Trauringe.",
    icons: {
      icon: "/media/rehn-trauringe-logo.png",
      shortcut: "/media/rehn-trauringe-logo.png",
    },
    openGraph: {
      title: "Rehn Trauringe — Your Vision. Our Craft.",
      description:
        "Wedding rings, fine jewellery, selected watches, and personal craftsmanship.",
      images: [{ url: socialImage, width: 1536, height: 1024 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Rehn Trauringe — Your Vision. Our Craft.",
      description:
        "Wedding rings, fine jewellery, selected watches, and personal craftsmanship.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${cormorant.variable} ${bodoni.variable} antialiased`}
        style={
          {
            "--font-geist-sans": geistSans.style.fontFamily,
            "--font-cormorant": cormorant.style.fontFamily,
            "--font-bodoni": bodoni.style.fontFamily,
          } as CSSProperties
        }
      >
        <span
          className="design-contract"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: designContract }}
        />
        {children}
      </body>
    </html>
  );
}
