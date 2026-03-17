import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SIG Academy - Formation QGIS et Cartographie",
  description: "Formation professionnelle en Systèmes d'Information Géographique (SIG) avec QGIS. Cartographie numérique, télédétection et analyse spatiale.",
  keywords: ["SIG", "QGIS", "Cartographie", "Télédétection", "Formation", "Géomatique", "Analyse spatiale"],
  authors: [{ name: "Géraud Finangnon AIDOFI" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "SIG Academy - Formation QGIS",
    description: "Maîtrisez les SIG et la cartographie avec QGIS",
    url: "https://sig-academy.vercel.app",
    siteName: "SIG Academy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIG Academy - Formation QGIS",
    description: "Maîtrisez les SIG et la cartographie avec QGIS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
