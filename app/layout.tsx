import type { Metadata } from "next";
import { Cairo, Lexend, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

// Cairo هو الخط الأساسي للنصوص العربية في كل التطبيق
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo-var",
});

// Lexend للعناوين الكبيرة
const lexend = Lexend({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-lexend-var",
});

// Inter للأرقام والإحصائيات (أوزان، عدات، سعرات)
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inter-var",
});

export const metadata: Metadata = {
  title: "FitCoach AR | مدربك الشخصي",
  description:
    "تطبيق عربي للتدريب، حساب السعرات، خطط الجيم، وسجل الأوزان.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={`${cairo.variable} ${lexend.variable} ${inter.variable} font-cairo antialiased min-h-screen`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
