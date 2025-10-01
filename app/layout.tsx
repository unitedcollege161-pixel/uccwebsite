import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "United Community College – Handwara | Skill Development & Education",
  description:
    "United Community College (UCC) Handwara empowers learners by blending traditional arts and modern skills. We offer free training for underprivileged, disabled individuals, and professional programs in trades, green technology, and cultural crafts.",
  keywords: [
    "United Community College",
    "Handwara college",
    "Kupwara education",
    "skill development J&K",
    "Sozni training",
    "hand embroidery",
    "solar technician course",
    "plumber training Kashmir",
    "free education programs",
  ],
  authors: [{ name: "United Community College Handwara" }],
  creator: "United Community College",
  publisher: "United Community College",
  icons: {
    icon: "/logo.png", // put favicon in /public
    apple: "/hero.jpg",
  },
  openGraph: {
    type: "website",
    url: "https://uccwebsite.vercel.app", // replace with real domain
    title: "United Community College – Handwara",
    description:
      "Transforming lives through education, trades, and cultural preservation. Free training for underprivileged & disabled learners.",
    siteName: "United Community College",
    images: [
      {
        url: "/hero.jpg", // should be a nice preview image
        width: 1200,
        height: 630,
        alt: "United Community College Campus",
      },
    ],
    locale: "en_IN",
  },
  alternates: {
    canonical: "https://yourdomain.com",
  },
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
        <Toaster />
        {children}
      </body>
    </html>
  );
}
