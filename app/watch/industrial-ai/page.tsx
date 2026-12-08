import type { Metadata } from "next";
import Link from "next/link";
import { PodcastExcerpts } from "../../components/podcast-excerpts";
import { interview, linkedinArticle, phoenixPath, podcast, podcastVideoId, rolloutArticle, site, watchPath } from "../../profile";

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
    <main className="frame section detail-page" id="main" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\u003c") }} />
      <PodcastExcerpts fullVideo />
      <section className="detail-copy" aria-labelledby="interview-takeaways">
        <h2 id="interview-takeaways">Questions to ask before investing in AI</h2>
        <p>Which operating decision should improve? What evidence will a reviewer see before acting on a recommendation? Agree on the baseline and the test for expansion before funding a wider rollout.</p>
        <Link className="inline-link" href={phoenixPath}>Read the Project Phoenix case study <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="detail-copy interview-reading" aria-labelledby="interview-reading-title">
        <h2 id="interview-reading-title">Further reading</h2>
        <ul>
          <li><a href={interview}>Inspection to action</a></li>
          <li><a href={rolloutArticle}>Roll out one unit first</a></li>
          <li><a href={linkedinArticle}>No Citation, No Trust</a></li>
        </ul>
      </section>
    </main>
  );
}
