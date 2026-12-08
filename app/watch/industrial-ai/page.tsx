import type { Metadata } from "next";
import Link from "next/link";
import { PodcastExcerpts } from "../../components/podcast-excerpts";
import { phoenixPath, podcast, podcastVideoId, site, watchPath } from "../../profile";

const title = "Beyond the AI Hype | Kash Mohammed Interview";
const videoTitle = "Beyond the AI Hype: Smarter Asset Decisions Start with Better Data";
const description = "Watch Kash Mohammed, President of intelliSPEC, on connecting inspection data, governing AI-assisted decisions, and proving value before scaling at the EPC Conference in Houston.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: watchPath },
  openGraph: { title, description, url: watchPath, type: "website", images: ["/assets/podcast-poster.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/podcast-poster.webp"] }
};

const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": site + watchPath + "#video",
  name: videoTitle,
  description,
  uploadDate: "2026-09-18T14:00:28-07:00",
  duration: "PT17M12S",
  thumbnailUrl: site + "/assets/podcast-poster.webp",
  embedUrl: "https://www.youtube-nocookie.com/embed/" + podcastVideoId,
  url: podcast,
  mainEntityOfPage: site + watchPath,
  publisher: { "@type": "Organization", name: "intelliSPEC", url: "https://intellispec.com/" }
};

export default function IndustrialAIInterview() {
  return (
    <main className="frame section detail-page" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\u003c") }} />
      <PodcastExcerpts fullVideo />
      <section className="detail-copy" aria-labelledby="interview-takeaways">
        <h2 id="interview-takeaways">What to take back to your team</h2>
        <p>Choose a decision that better data could improve and define the operating measure before selecting a tool. Connect the evidence to the asset so inspection and reliability teams start from the same record. Require AI recommendations to explain their basis so people can judge them. Prove the workflow on one use case and use the result to decide where to expand.</p>
        <Link className="inline-link" href={phoenixPath}>Read the Project Phoenix case study <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
