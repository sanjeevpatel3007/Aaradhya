// app/layout.tsx or app/layout.jsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "आराध्या हाई स्कूल राजगढ़ हिनौती | Admissions Open (LKG से 10वीं तक)",
  description:
    "आराध्या हाई स्कूल में गुणवत्तापूर्ण शिक्षा, अनुभवी शिक्षक, स्मार्ट क्लास, पुस्तकालय, खेल का मैदान, व अन्य आधुनिक सुविधाएं। प्रवेश प्रारंभ।",
  keywords: [
    "आराध्या हाई स्कूल",
    "LKG से 10वीं तक",
    "स्कूल प्रवेश 2025",
    "Rajgarh Hinoti School",
    "सीधी म.प्र. के सर्वश्रेष्ठ स्कूल",
    "स्मार्ट क्लास स्कूल",
    "RTE नि:शुल्क प्रवेश",
  ],
  authors: [{ name: "आराध्या हाई स्कूल, राजगढ़" }],
  creator: "Aaradhya High School IT Team",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground pt-16 sm:pt-20`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
