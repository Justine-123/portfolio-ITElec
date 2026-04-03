import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Portfolio | Web Developer",
  description: "A modern portfolio website with a clean header layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Main Content */}
          <main className="flex-1 w-full flex flex-col px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40">
            {children}
          </main>

          {/* Footer */}
          <footer className="w-full py-6 bg-gray-800 dark:bg-gray-900 text-center text-sm text-gray-400">
            © 2026 Dave Sumagang — Crafted with passion
          </footer>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}