import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul Poona | AI & Data Analytics Developer Portfolio",
  description:
    "Professional portfolio of Rahul Poona, an AI & Data Analytics Developer. Specializing in machine learning models, big data analytics dashboards, and scalable full-stack applications.",
  keywords: [
    "Rahul Poona",
    "AI Developer Portfolio",
    "Data Analytics Portfolio",
    "Full Stack Developer",
    "Next.js Portfolio",
    "React Developer India",
    "Big Data Analytics",
    "Power BI Specialist",
    "TensorFlow OpenCV",
  ],
  authors: [{ name: "Rahul Poona", url: "https://github.com" }],
  openGraph: {
    title: "Rahul Poona | AI & Data Analytics Developer",
    description:
      "Building AI-powered applications, data-driven dashboards, and scalable software solutions.",
    url: "https://rahulpoona.vercel.app",
    siteName: "Rahul Poona Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Poona | AI & Data Analytics Developer",
    description:
      "Building AI-powered applications, data-driven dashboards, and scalable software solutions.",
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
      className={`${inter.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-accent-cyan/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
