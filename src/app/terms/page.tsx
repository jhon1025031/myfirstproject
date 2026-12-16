import type { Metadata } from "next";
import Link from "next/link";
import { getCatalogConfig } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getCatalogConfig();
  return {
    title: `Terms of Service — ${config.siteName}`,
    description: `Terms and conditions for using ${config.siteName}.`,
  };
}

export default async function TermsPage() {
  const config = await getCatalogConfig();
  const siteName = config.siteName;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6 sm:p-10 space-y-8">
        <div className="border-b border-slate-800 pb-6 space-y-2">
          <h1 className="text-3xl font-extrabold text-white">Terms of Service</h1>
          <p className="text-xs text-slate-400">Last updated: December 14, 2026</p>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          By accessing or using <strong>{siteName}</strong>, you agree to be bound by these Terms of
          Service. If you do not agree with any part of these terms, please discontinue using the
          website immediately.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Nature of the Service</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {siteName} is a metadata catalog and automated indexing interface. We do not host,
            upload, store, or transmit any video files on our servers. All media streams are served
            directly by independent third-party providers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. User Responsibility</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            You are solely responsible for ensuring that your use of {siteName} and any linked
            third-party services complies with the laws and regulations of your country or
            jurisdiction. You agree not to misuse the platform, attempt unauthorized access, or
            disrupt site operations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Intellectual Property & Copyright</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            All movie and TV metadata, posters, and descriptions belong to their respective owners
            and are sourced via public APIs. This product uses the TMDB API but is not endorsed or
            certified by TMDB. For copyright concerns, please follow our{" "}
            <Link href="/dmca" className="text-red-400 hover:text-red-300 underline">
              DMCA Notice
            </Link>{" "}
            procedure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Disclaimer of Warranties</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {siteName} is provided on an "as is" and "as available" basis
            without warranties of any kind. We do not guarantee uninterrupted availability, accuracy
            of third-party metadata, or the availability and safety of external embedded players.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Limitation of Liability</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Under no circumstances shall {siteName} or its operators be liable for any direct,
            indirect, incidental, or consequential damages resulting from your use of the website or
            any third-party content accessed through it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">6. Modifications to Terms</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We reserve the right to modify or update these Terms of Service at any time without
            prior notice. Continued use of the website after changes are posted constitutes your
            acceptance of the updated terms.
          </p>
        </section>
      </div>
    </main>
  );
}
