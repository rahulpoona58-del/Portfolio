import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul Poona — Software Developer | Data | AI",
  description:
    "Final-year Computer Science student building real-world software, data-driven products, and intelligent systems.",
  keywords: [
    "Rahul Poona",
    "Software Developer",
    "Data Analytics",
    "Artificial Intelligence",
    "Full Stack Developer",
    "Next.js",
    "FastAPI",
    "Python",
    "Computer Science",
    "Parul University",
  ],
  authors: [{ name: "Rahul Poona", url: "https://github.com/rahulpoona58-del" }],
  openGraph: {
    title: "Rahul Poona — Software Developer | Data | AI",
    description:
      "Final-year Computer Science student building real-world software, data-driven products, and intelligent systems.",
    url: "https://rahulpoona.vercel.app",
    siteName: "Rahul Poona",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Poona — Software Developer | Data | AI",
    description:
      "Final-year Computer Science student building real-world software, data-driven products, and intelligent systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#050505] text-[#F5F5F5] selection:bg-[#38BDF8]/20 selection:text-[#38BDF8]">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
