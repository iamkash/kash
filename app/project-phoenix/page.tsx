import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { phoenixPath, press, site, watchPath } from "../profile";

const title = "Project Phoenix | Kash Mohammed’s AI-Enabled Transformation";
const description = "How Kash Mohammed, President of intelliSPEC, is expanding inspection workflows into enterprise asset management through a shared asset record, governed AI, and evidence-led delivery.";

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
  citation: press,
  mainEntityOfPage: site + phoenixPath
};

export default function PhoenixCaseStudy() {
  return (
    <main id="main" className="frame section detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\u003c") }} />
      <header className="detail-intro">
        <p className="kicker">intelliSPEC · Executive case study</p>
        <h1>Project Phoenix</h1>
        <p>{description}</p>
        <p className="source-note"><Link href="/biography/">Kashif (Kash) Mohammed</Link> · <a href={press}>President appointment announcement</a></p>
      </header>
      <figure className="story-visual detail-cover">
        <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} preload />
        <figcaption>Illustrative field scene</figcaption>
      </figure>
      <div className="detail-copy">
        <section aria-labelledby="phoenix-mandate">
          <h2 id="phoenix-mandate">Why I expanded the platform</h2>
          <p>Once an inspector flags a finding, integrity and reliability teams have to decide whether to monitor it, investigate it, or intervene. That decision draws on the same asset’s inspection history, condition, schedule, and supporting documents. Fragmented tools leave teams to reconstruct that picture under time pressure.</p>
          <p>I set the direction to expand intelliSPEC from inspection workflows into enterprise asset management. Phoenix brings that product strategy together with a delivery process for testing the changes and an approach to governing AI quality and cost.</p>
        </section>
        <section aria-labelledby="phoenix-model">
          <h2 id="phoenix-model">How I lead the change</h2>
          <ol>
            <li><strong>Define the decision.</strong> Name the owner, the workflow that needs to improve, and the evidence that would show the change is ready.</li>
            <li><strong>Deliver a verifiable increment.</strong> Use AI to help assemble evidence and test changes. Scale the review to the risk and keep the acceptance criteria traceable.</li>
            <li><strong>Review, release, and measure.</strong> People authorize release. Monitor adoption, reliability, and cost to decide what to scale or revise.</li>
          </ol>
          <Link className="inline-link" href="/#ai-dlc">Explore the operating model and 3D illustration <span aria-hidden="true">↗</span></Link>
        </section>
        <section aria-labelledby="phoenix-evidence">
          <h2 id="phoenix-evidence">What the records support</h2>
          <dl className="detail-evidence">
            <div><dt>Integrated behind rollout controls</dt><dd>Asset Graph navigation and condition views were integrated. Inspection schedules and supporting documents link back to the asset.</dd></div>
            <div><dt>Approved AI governance design</dt><dd>The design sets out spending limits, usage visibility, and answer-quality evaluation. Broader rollout depends on the evidence gathered during validation.</dd></div>
            <div><dt>Documented release process</dt><dd>The process links changes to acceptance criteria and uses automated checks to give human reviewers evidence before release.</dd></div>
          </dl>
          <p>Program records substantiate these milestones. A field impact claim would require measured adoption, rework, or time from finding to decision after rollout.</p>
        </section>
        <Link className="action" href={watchPath}>Watch my EPC Conference interview <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
