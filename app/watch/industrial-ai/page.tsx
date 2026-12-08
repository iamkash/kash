import type { Metadata } from "next";
import Link from "next/link";
import { PodcastExcerpts } from "../../components/podcast-excerpts";
import { phoenixPath, podcast, podcastVideoId, site, watchPath } from "../../profile";

const title = "Beyond the AI Hype | Kash Mohammed Interview";
const videoTitle = "Beyond the AI Hype: Smarter Asset Decisions Start with Better Data";
const description = "At Houston’s EPC Conference, intelliSPEC President Kash Mohammed discusses inspection records, how to review AI recommendations, and where to start a rollout.";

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
        <p>Pick one decision your team makes often. Agree on how to measure it before buying a tool. Give reviewers the records behind each AI recommendation, then use the results of the first trial to decide whether to expand.</p>
        <Link className="inline-link" href={phoenixPath}>Read the Project Phoenix case study <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
