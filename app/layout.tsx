import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jason Chen | Software & AI Engineer",
    template: "%s | Jason Chen",
  },

  description:
    "Jason Chen's engineering portfolio featuring software engineering, artificial intelligence, GPU computing, multimodal AI, and cloud-based applications.",

  keywords: [
    "Jason Chen",
    "NYU Courant",
    "Software Engineer",
    "AI Engineer",
    "Machine Learning",
    "Forward Deployed Engineer",
    "CUDA",
    "GPU Computing",
    "Computer Vision",
    "Full Stack Development",
  ],

  authors: [
    {
      name: "Jason Chen",
    },
  ],

  creator: "Jason Chen",

  metadataBase: new URL(
    "https://jason-portfolio-blond.vercel.app"
  ),

  openGraph: {
    title: "Jason Chen | Software & AI Engineer",
    description:
      "Explore my software engineering, AI research, GPU computing, and cloud application projects.",
    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
