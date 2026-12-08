import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { linkedinArticle, press } from "../profile";
import { PrintSummary } from "./print-summary";

export const metadata: Metadata = {
  title: "Executive Summary | Kashif Mohammed",
  description: "A one-page profile of Kashif Mohammed, President of intelliSPEC, covering industrial software growth, P&L leadership, and business transformation.",
  alternates: { canonical: "/executive-summary/" }
};

export default function ExecutiveSummary() {
  return (
    <main id="main" tabIndex={-1} className="frame executive-brief">
      <header className="brief-header">
        <div>
          <p className="kicker">Executive summary</p>
          <h1>Kashif Mohammed</h1>
          <p className="brief-position">President, intelliSPEC</p>
          <p className="brief-intro">Leads intelliSPEC’s expansion into enterprise asset management. Previously held upstream energy P&amp;L responsibility at S&amp;P Global and moved fleet software to subscriptions at ABS Group.</p>
          <div className="actions brief-actions">
            <PrintSummary />
            <Link className="inline-link" href="/biography/">Full biography <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <Image className="brief-portrait" src="/assets/portrait-cover.webp" alt="Portrait of Kashif Mohammed" width={1200} height={1200} preload />
      </header>

      <section className="brief-section" aria-labelledby="brief-record">
        <h2 id="brief-record">Selected business transformations</h2>
        <dl className="brief-record">
          <div>
            <dt>intelliSPEC</dt>
            <dd>Made a shared asset record the basis for expanding beyond inspections. Project Phoenix linked schedules and documents to the asset and built condition views behind rollout controls.</dd>
          </div>
          <div>
            <dt>S&amp;P Global</dt>
            <dd>Led post-merger integration of upstream energy software. Consolidated products on a shared subscription platform to support revenue growth and lower operating costs.</dd>
          </div>
          <div>
            <dt>ABS Group</dt>
            <dd>Moved fleet management software to cloud subscriptions and used customer feedback and product usage to decide where to expand.</dd>
          </div>
        </dl>
      </section>

      <section className="brief-section" aria-labelledby="brief-leadership">
        <h2 id="brief-leadership">Investment and oversight</h2>
        <p>He evaluates expansion against adoption, operating cost, reliability, and risk. His AI-DLC model names a person to approve each release. For inspection AI, he checks answer sources, access controls, and time saved before expanding.</p>
      </section>

      <section className="brief-section" aria-labelledby="brief-education">
        <h2 id="brief-education">Education</h2>
        <p>MBA, McCombs School of Business at The University of Texas at Austin. MS in Computer Engineering, University of Houston–Clear Lake.</p>
      </section>
      <p className="brief-references"><a href={press}>Appointment announcement</a> · <Link href="/project-phoenix/">Project Phoenix</Link> · <a href={linkedinArticle}>Inspection AI oversight</a> · <a href="https://www.iamkash.info/">iamkash.info</a></p>
    </main>
  );
}
