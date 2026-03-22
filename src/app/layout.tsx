import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "مساعد الباحث - أداة البحث العلمي الذكية",
  description: "تطبيق متكامل لمساعدة الباحثين في البحث العلمي، اقتراح عناوين البحث، التدقيق اللغوي، قياس نسبة الاقتباس، والترجمة الأكاديمية.",
  keywords: ["بحث علمي", "مراجع", "ترجمة أكاديمية", "تدقيق لغوي", "اقتباس", "جامعات", "مكتبات"],
  authors: [{ name: "مساعد الباحث" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "مساعد الباحث - أداة البحث العلمي الذكية",
    description: "تطبيق متكامل لمساعدة الباحثين في البحث العلمي",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700&family=Tajawal:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-arabic antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
