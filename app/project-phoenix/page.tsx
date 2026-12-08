import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { phoenixPath, press, site, watchPath } from "../profile";

const title = "Project Phoenix at intelliSPEC | Kash Mohammed";
const description = "How intelliSPEC President Kash Mohammed uses a shared asset record and his AI-DLC model to expand inspection software into enterprise asset management.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: phoenixPath },
  openGraph: { title, description, url: phoenixPath, type: "article", images: ["/assets/transformations/phoenix.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/transformations/phoenix.webp"] }
};

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": site + phoenixPath + "#case-study",
  headline: "Project Phoenix at intelliSPEC",
  description,
  url: site + phoenixPath,
  image: site + "/assets/transformations/phoenix.webp",
  author: { "@type": "Person", "@id": site + "/#kashif-mohammed", name: "Kashif (Kash) Mohammed", url: site + "/biography/" },
  mainEntityOfPage: site + phoenixPath
};

export default function PhoenixCaseStudy() {
  return (
    <main id="main" tabIndex={-1} className="frame section detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\u003c") }} />
      <header className="detail-intro">
        <p className="kicker">intelliSPEC · Executive case study</p>
        <h1>Project Phoenix</h1>
        <p>To expand intelliSPEC beyond inspection software, I chose a shared asset record as the foundation. Phoenix links schedules and documents to that record and gives teams a way to test new condition views before a wider rollout.</p>
        <p className="source-note"><Link href="/biography/">Kashif (Kash) Mohammed</Link> · <a href={press}>President appointment announcement</a></p>
      </header>
      <figure className="story-visual detail-cover">
        <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} preload />
        <figcaption>Illustrative field scene</figcaption>
      </figure>
      <div className="detail-copy">
        <section aria-labelledby="phoenix-evidence">
          <h2 id="phoenix-evidence">What teams built and approved</h2>
          <p>Internal project records document these delivery milestones and design approvals.</p>
          <dl className="detail-evidence">
            <div><dt>Asset records</dt><dd>Teams built Asset Graph navigation and condition views behind rollout controls. Schedules and documents link to the asset.</dd></div>
            <div><dt>Approved AI design</dt><dd>The design specifies spending limits, usage tracking, and tests for answer quality.</dd></div>
            <div><dt>Documented release process</dt><dd>Teams document what a change must do and give reviewers automated test results before release.</dd></div>
          </dl>
          <p>A decision to expand would need evidence of field adoption, rework, and the time from finding to decision. Those measures are still open in this case study.</p>
        </section>
        <section aria-labelledby="phoenix-mandate">
          <h2 id="phoenix-mandate">The business decision</h2>
          <p>When an inspector flags a finding, reliability and integrity teams decide whether to monitor, investigate, or repair the equipment. They lose time when its history, condition, and next inspection live in separate systems.</p>
          <p>I chose to put those records under the asset, so teams can start with the equipment in front of them.</p>
        </section>
        <section aria-labelledby="phoenix-model">
          <h2 id="phoenix-model">How I lead the change</h2>
          <ol>
            <li><strong>Name the owner.</strong> Agree on the decision the change should improve and how to test it.</li>
            <li><strong>Test small releases.</strong> Use AI to help assemble records and run tests. Require more checks for changes that carry more risk.</li>
            <li><strong>Review before release.</strong> A person signs off. Track field use, reliability, and cost before expanding.</li>
          </ol>
          <Link className="inline-link" href="/operating-model/">Explore the operating model and 3D illustration <span aria-hidden="true">↗</span></Link>
        </section>
        <Link className="action" href={watchPath}>Watch my EPC Conference interview <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
