import type { Metadata } from "next";
import { ThemeProvider } from "@/lib/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetailFlow - Retail Decision Intelligence",
  description:
    "Transaction-driven retail analytics, demand forecasting and replenishment planning.",
  keywords: [
    "retail analytics",
    "sales forecasting",
    "inventory optimization",
    "business intelligence",
  ],
  authors: [{ name: "RetailFlow Team" }],
  openGraph: {
    title: "RetailFlow - Retail Decision Intelligence",
    description:
      "Transaction intelligence, demand forecasting and replenishment planning for modern retailers.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetailFlow - Retail Decision Intelligence",
    description: "Retail analytics with explainable forecasting and replenishment decisions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0ea5e9" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 transition-colors duration-300 overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
