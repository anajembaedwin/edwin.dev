import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TerminalWindow } from "@/components/terminal/TerminalWindow";

const jetbrainsMono = localFont({
  src: [
    {
      path: "../public/fonts/JetBrainsMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/JetBrainsMono-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/JetBrainsMono-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["IBM Plex Mono", "Fira Code", "ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://edwin.dev"
  ),
  title: "edwin@fullstack — ~/portfolio",
  description:
    "Edwin — Full Stack Engineer & Founder of Buzbit Technology Solutions. Building systems that scale, end to end.",
  openGraph: {
    title: "edwin@fullstack — ~/portfolio",
    description: "Full Stack Engineer · TypeScript · Python · NestJS · Django · React",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "edwin@fullstack — ~/portfolio",
    description: "Full Stack Engineer · TypeScript · Python · NestJS · Django · React",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="font-mono">
        <TerminalWindow>{children}</TerminalWindow>
      </body>
    </html>
  );
}
