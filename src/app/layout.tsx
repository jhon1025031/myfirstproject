import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ApkAdGate from "@/components/ApkAdGate";
import WebOnlyAds from "@/components/WebOnlyAds";
import { getCatalogConfig } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getCatalogConfig();
  return {
    title: {
      default: `${config.siteName} — Watch Free Movies & TV Series`,
      template: `%s | ${config.siteName}`,
    },
    description:
      "Watch all OTT platform Movies, Series Free of Cost",
    icons: {
      icon: "/icon.png?v=2",
      shortcut: "/icon.png?v=2",
      apple: "/icon.png?v=2",
    },
  };
}


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await getCatalogConfig();

  return (
    <html lang="en" className="dark">
      <body className="bg-[#0B0F19] text-slate-100 min-h-screen flex flex-col antialiased selection:bg-red-600 selection:text-white">
        <Navbar siteName={config.siteName} />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-800/80 bg-[#080B12] pt-6 pb-24 md:pb-6 mt-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3 text-center text-xs text-slate-400">
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Link href="/dmca" className="hover:text-white transition">
        DMCA
      </Link>
      <Link href="/privacy" className="hover:text-white transition">
        Privacy Policy
      </Link>
      <Link href="/terms" className="hover:text-white transition">
        Terms of Service
      </Link>
    </div>
    <p>© {config.siteName}</p>
  </div>
</footer>

        <ApkAdGate />
        <WebOnlyAds />

        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NNZ2FMHD2W"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NNZ2FMHD2W');
          `}
        </Script>
      </body>
    </html>
  );
}
