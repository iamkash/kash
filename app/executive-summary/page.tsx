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
    <main id="main" className="frame executive-brief">
      <header className="brief-header">
        <div>
          <p className="kicker">Executive summary</p>
          <h1>Kashif Mohammed</h1>
          <p className="brief-position">President, intelliSPEC</p>
          <p>Industrial software executive with prior upstream energy P&amp;L responsibility at S&amp;P Global and experience moving energy and maritime software to subscriptions.</p>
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
            <dt>S&amp;P Global</dt>
            <dd>Led post-merger integration of upstream energy software. Consolidated products on a shared subscription platform to support revenue growth and lower operating costs.</dd>
          </div>
          <div>
            <dt>ABS Group</dt>
            <dd>Moved fleet management software to cloud subscriptions and used customer feedback and product usage to decide where to expand.</dd>
          </div>
          <div>
            <dt>intelliSPEC</dt>
            <dd>Expanding from inspection software into enterprise asset management. With Project Phoenix, teams linked inspection schedules and documents to a shared asset record and built condition views behind rollout controls.</dd>
          </div>
        </dl>
      </section>

      <section className="brief-section" aria-labelledby="brief-leadership">
        <h2 id="brief-leadership">How he leads change</h2>
        <p>His AI-DLC operating model uses AI to help test changes and assigns release approval to a named person. Before expanding inspection AI, he calls for traceable answers, access controls, and a measure of time saved.</p>
      </section>

      <section className="brief-section" aria-labelledby="brief-education">
        <h2 id="brief-education">Education</h2>
        <p>MBA, McCombs School of Business at The University of Texas at Austin. MS in Computer Engineering, University of Houston–Clear Lake.</p>
      </section>
      <p className="brief-references"><a href={press}>Appointment announcement</a> · <Link href="/project-phoenix/">Project Phoenix</Link> · <a href={linkedinArticle}>Inspection AI oversight</a> · <a href="https://www.iamkash.info/">iamkash.info</a></p>
    </main>
  );
}
