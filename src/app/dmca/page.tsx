import type { Metadata } from "next";
import { getCatalogConfig } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getCatalogConfig();
  return {
    title: `DMCA Notice — ${config.siteName}`,
    description: `DMCA copyright policy and link removal procedure for ${config.siteName}.`,
  };
}

export default async function DmcaPage() {
  const config = await getCatalogConfig();
  const siteName = config.siteName;
  const contactEmail = "dmca@netmirrorlive.com"; // Apna asli email yahan daalo

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6 sm:p-10 space-y-8">
        <div className="border-b border-slate-800 pb-6 space-y-2">
          <h1 className="text-3xl font-extrabold text-white">DMCA Notice</h1>
          <p className="text-xs text-slate-400">Last updated: December 14, 2026</p>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          <strong>{siteName}</strong> functions strictly as an automated search index and metadata
          aggregator. We <strong>DO NOT</strong> host, store, stream, or upload any video, media
          file, or copyrighted material on our servers.
        </p>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Automated Third-Party Indexing</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            All metadata, posters, and descriptions displayed on {siteName} are fetched in real-time
            from publicly available third-party APIs (such as TMDB). All embedded players and media
            links accessible via {siteName} are hosted by unaffiliated third-party websites and
            providers. {siteName} acts merely as an automated directory and search tool linking to
            content already publicly available on the internet.
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We have no control over the content hosted by these third-party services. We do not
            curate, upload, or manage any media files, and therefore cannot directly delete videos
            from the internet because they do not reside on our infrastructure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Copyright Infringement & Removal</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {siteName} respects intellectual property rights and complies with applicable copyright
            laws, including the Digital Millennium Copyright Act (DMCA). If you are a copyright
            owner or an authorized agent and believe that a specific page or embedded link indexed
            on {siteName} infringes upon your copyright, you may submit a takedown request. Upon
            receiving a valid notice, we will promptly blacklist and remove the indexed link from
            our platform.
          </p>
          <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/30 text-sm text-slate-200">
            <strong className="text-red-400">Important:</strong> Removing a link from {siteName}{" "}
            will <strong>NOT</strong> remove the actual media file from the internet. The content
            remains on the third-party server hosting it. For permanent removal, you must contact
            the actual hosting provider directly.
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Submitting a Takedown Notice</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            To request the removal of an indexed link from {siteName}, please email our
            administrative team at{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="text-red-400 hover:text-red-300 underline"
            >
              {contactEmail}
            </a>
            . To ensure a prompt response (usually within 24–48 hours), your request must include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-300">
            <li>The exact {siteName} URL(s) where the indexed link or embed is located.</li>
            <li>Specific details identifying the copyrighted work claimed to have been infringed.</li>
            <li>Proof of copyright ownership or authorization to act on behalf of the rights holder.</li>
            <li>Your full name, organization (if applicable), and a valid contact email address.</li>
            <li>
              A statement of good-faith belief that the disputed use is not authorized by the
              copyright owner, its agent, or the law.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
