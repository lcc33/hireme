import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hire Aizen | Muhammad Is'haq - Frontend Developer",
  description:
    "You've seen my portfolio. Still not convinced? Let's get personal. I'm Aizen — a skilled, fun, and fast-moving React/Next.js frontend developer from Nigeria who's obsessed with building cool stuff. Available for freelance, contracts, and full-time roles.",

  keywords: [
    "Muhammad Is'haq",
    "Aizen",
    "frontend developer",
    "hire frontend developer",
    "Next.js developer Nigeria",
    "React developer for hire",
    "TypeScript developer",
    "NestJS developer",
    "Veryunreal",
    "frontend engineer Ilorin",
    "frontend engineer",
    "hire React developer",
  ],

  authors: [{ name: "Muhammad Is'haq (Aizen)" }],
  creator: "Muhammad Is'haq",

  // ← Add this for Canonical URL
  metadataBase: new URL("https://hireme.muhammadishaq.xyz"),
  alternates: {
    canonical: "/",   // This will become https://hireme.muhammadishaq.xyz/
  },

  openGraph: {
    title: "Hire Aizen — Muhammad Is'haq | Let's Build Something Unreal",
    description:
      "Skilled frontend developer with Next.js, React & TypeScript. Good looking, funny, and ships 10x faster. Ready to join your team or build your next project.",
    url: "https://hireme.muhammadishaq.xyz",
    siteName: "Aizen | Muhammad Is'haq",
    images: [
      {
        url: "/og-image.jpg",        // Put your image in public/ folder
        width: 1200,
        height: 630,
        alt: "Muhammad Is'haq (Aizen) - Frontend Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hire Aizen — Muhammad Is'haq",
    description:
      "Frontend dev who loves building cool stuff. Good looking + great sense of humour included. Let's talk.",
    images: ["/og-image.jpg"],
    creator: "@aizenwritescode",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}