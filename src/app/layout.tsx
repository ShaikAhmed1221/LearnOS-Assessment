import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LearnOS — Student Dashboard",
  description: "Your futuristic learning command center",
  keywords: ["education", "learning", "dashboard", "courses"],
  authors: [{ name: "LearnOS Team" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "LearnOS — Student Dashboard",
    description: "Your futuristic learning command center",
    type: "website",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`
          ${jetbrainsMono.variable}
          bg-bg-base
          text-text-primary
          antialiased
          min-h-screen
        `}
      >
        {children}
      </body>
    </html>
  );
}
