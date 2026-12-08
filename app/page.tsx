import Image from "next/image";
import Link from "next/link";
import { StructuredProfile } from "./components/structured-profile";
import { phoenixPath, profileMetadata, watchPath } from "./profile";

export const metadata = profileMetadata("/");

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="executive-home">
      <StructuredProfile path="/" />
      <section className="hero executive-hero" id="home" aria-labelledby="name">
        <div className="frame executive-cover">
          <div className="hero-copy">
            <p className="kicker">President, intelliSPEC</p>
            <h1 id="name">Kashif <br />Mohammed</h1>
            <p className="cover-thesis">I am taking intelliSPEC from inspection software into industrial asset management.</p>
          </div>
          <p className="cover-proof" id="stats">
            <span className="cover-remit">Upstream energy P&amp;L</span>
            <span className="cover-attribution">S&amp;P Global Commodity Insights · 2023–2025</span>
          </p>
          <div className="actions cover-actions">
            <Link className="action" href="/executive-summary/">Executive summary <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="portrait executive-portrait">
            <Image src="/assets/portrait-cover.webp" alt="Kashif Mohammed" width={1200} height={1200} preload />
          </figure>
        </div>
      </section>

      <section className="home-work" id="accompl" aria-labelledby="work-title">
        <article className="frame home-feature" id="phoenix">
          <div className="home-feature-copy">
            <p className="kicker" id="about">Project Phoenix · intelliSPEC</p>
            <h2 id="work-title">From inspection to asset management</h2>
            <p id="phoenix-results">I chose a shared asset record as the foundation for expanding intelliSPEC. Project Phoenix gives teams one place to find inspection schedules and supporting documents before deciding what action to take.</p>
            <div id="ai-dlc">
              <Link className="inline-link" href={phoenixPath}>Read the Phoenix case study <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <figure className="home-feature-art">
            <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} sizes="(max-width: 751px) 90vw, 50vw" />
            <figcaption>Illustrative industrial scene</figcaption>
          </figure>
        </article>

        <section className="frame home-business" aria-labelledby="commercial-title">
          <h2 id="commercial-title">Commercial transformations</h2>
          <div className="home-business-grid">
            <article id="sp-case">
              <p className="kicker">S&amp;P Global · 2023–2025</p>
              <h3><Link href="/biography/#sp-global">Post-merger integration <span aria-hidden="true">↗</span></Link></h3>
              <p>I held the upstream energy P&amp;L through the merger integration and brought legacy products onto one subscription platform to reduce duplicate operating costs.</p>
              <p className="case-result">
                <strong>15 months</strong>
                <span>Payback on platform consolidation<small>Résumé-reported</small></span>
              </p>
            </article>
            <article id="abs-case">
              <p className="kicker">ABS Group · 2019–2023</p>
              <h3><Link href="/biography/#abs-group">Fleet software subscriptions <span aria-hidden="true">↗</span></Link></h3>
              <p>I moved fleet management software to cloud subscriptions and used customer feedback and usage data to decide where to expand.</p>
              <p className="case-result">
                <strong>120%</strong>
                <span>Net revenue retention for the new SaaS portfolio<small>Résumé-reported</small></span>
              </p>
            </article>
          </div>
        </section>
      </section>

      <section className="home-profile" id="core-comp" aria-labelledby="profile-title">
        <div className="frame home-profile-grid">
          <div>
            <h2 id="profile-title">How I decide what to scale</h2>
            <p>I look at what customers will pay for, what it costs to deliver, and what could go wrong. Before committing more capital, I name an owner and set the conditions for expanding or stopping.</p>
            <div className="actions" id="credentials">
              <Link className="inline-link" href="/biography/">Executive biography <span aria-hidden="true">↗</span></Link>
              <span id="skills">
                <Link className="inline-link" id="education" href="/leadership/">Career and education <span id="volunteering" aria-hidden="true">↗</span></Link>
              </span>
            </div>
          </div>
          <aside id="insights" aria-labelledby="interview-title">
            <Link className="home-interview" id="podcast" href={watchPath}>
              <Image src="/assets/podcast-poster.webp" alt="" width={480} height={360} sizes="(max-width: 751px) 28vw, 180px" />
              <div>
                <p className="kicker">EPC Conference · Interview</p>
                <h3 id="interview-title">Beyond the AI hype <span aria-hidden="true">↗</span></h3>
                <p>How I test industrial AI before funding a wider rollout.</p>
              </div>
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
