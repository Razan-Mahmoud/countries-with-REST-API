import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/lib/providers/theme-provider";
import Header from "./components/common/header";
import "./globals.css";
import ScrollToTopButton from "./components/common/scroll-to-top-button";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  openGraph: {
    title: "Countries With REST APIs",
    description:
      "Explore countries worldwide with quick access to flags, capitals, and currencies in one easy-to-browse guide.",
    type: "website",
    siteName: "Where in the world?",
    url: "https://rest-countries-api-mu-five.vercel.app/",
    images: [
      {
        url: "https://rest-countries-api-mu-five.vercel.app/",
        width: 1200,
        height: 630,
        alt: "Countries With REST APIs Preview",
      },
    ],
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
        className={`${geistSans.variable} ${geistMono.variable} bg-zinc-100 antialiased dark:bg-slate-700 dark:text-zinc-200`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="theme-preference"
          enableColorScheme
          disableTransitionOnChange
        >
          {/* Header */}
          <Header />

          {/* Main App */}
          {children}
          <ScrollToTopButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
