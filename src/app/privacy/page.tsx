import type { Metadata } from "next";
import { getCatalogConfig } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getCatalogConfig();
  return {
    title: `Privacy Policy — ${config.siteName}`,
    description: `Privacy Policy explaining how ${config.siteName} handles data, cookies, and third-party services.`,
  };
}

export default async function PrivacyPage() {
  const config = await getCatalogConfig();
  const siteName = config.siteName;
  const contactEmail = "contact@netmirrorlive.com"; // Apna asli email yahan daalo

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6 sm:p-10 space-y-8">
        <div className="border-b border-slate-800 pb-6 space-y-2">
          <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
          <p className="text-xs text-slate-400">Last updated: December 14, 2026</p>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Your privacy is important to us. This Privacy Policy explains what information is
          collected when you visit <strong>{siteName}</strong> and how it is used.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {siteName} does not require user registration, accounts, or personal details to browse
            the website. Like most websites, our hosting infrastructure may automatically record
            standard non-personally identifiable server logs such as browser type, device type,
            referring URLs, and approximate timestamps to maintain security and performance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Cookies & Third-Party Advertising</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We partner with third-party advertising networks to display advertisements on{" "}
            {siteName}. These ad networks may use cookies, web beacons, or similar technologies to
            deliver relevant ads, cap ad frequency, and measure campaign performance. {siteName}{" "}
            has no direct access to or control over cookies placed by third-party advertisers.
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            You can disable or clear cookies at any time through your browser settings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Third-Party Embeds & External Links</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Our pages include metadata from third-party APIs (such as TMDB) and embedded players
            hosted on external domains. Interacting with embedded players or external links is
            governed by the respective third party's privacy policy, not ours.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Children's Privacy</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {siteName} does not knowingly collect any personal information from children under the
            age of 13. If you believe a child has provided personal data via email or contact
            channels, please contact us and we will promptly delete it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Changes & Contact</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We may update this Privacy Policy from time to time. For any privacy-related questions,
            contact us at{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="text-red-400 hover:text-red-300 underline"
            >
              {contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
