import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import AnalyticsChoice from "@/components/AnalyticsChoice";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" }
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.CURRENT_SITE_DOMAIN || 'www.huascaranpark.com'}`),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
    <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
    <template data-adsense-disabled="" dangerouslySetInnerHTML={{ __html: "<script async src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634\" crossorigin=\"anonymous\"></script>" }} />
</head>
      <body className="antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          {children}
          <AnalyticsChoice />
        </ThemeProvider>
      </body>
    </html>
  );
}
