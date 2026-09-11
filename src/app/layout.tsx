import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LIHI Accountability — Housing Safety & Wrongful Death Investigation",
  description:
    "Independent investigation and public intake portal documenting safety violations, negligence, and wrongful death accountability at Low Income Housing Institute (LIHI) facilities. Complaint filed November 25, 2026.",
  keywords: [
    "LIHI",
    "Low Income Housing Institute",
    "accountability",
    "housing safety",
    "wrongful death",
    "Clay Apartments",
    "Seattle housing",
    "tenant rights",
  ],
  openGraph: {
    title: "LIHI Accountability — Demand Housing Safety",
    description:
      "Public intake portal for documenting safety violations at LIHI facilities. Formal complaint filing November 25, 2026.",
    url: "https://lihi.maroon-technologies.org",
    siteName: "LIHI Accountability",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LIHI Accountability — Demand Housing Safety",
    description:
      "Public intake portal for documenting safety violations at LIHI facilities.",
  },
  metadataBase: new URL("https://lihi.maroon-technologies.org"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#080e1b] text-gray-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
