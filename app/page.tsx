import Image from "next/image";
import Link from "next/link";
import { StructuredProfile } from "./components/structured-profile";
import { interview, linkedinArticle, phoenixPath, profileMetadata, rolloutArticle, watchPath } from "./profile";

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
            <p className="cover-thesis">I’m expanding intelliSPEC from inspection software into industrial asset management. I bring experience managing an upstream energy P&amp;L, integrating software after a merger, and moving products to subscriptions.</p>
          </div>
          <div className="actions cover-actions">
            <Link className="action" href="/executive-summary/">Executive summary <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="portrait executive-portrait">
            <Image src="/assets/portrait-cover.webp" alt="Kashif Mohammed" width={1200} height={1200} preload />
          </figure>
        </div>
      </section>

      <div className="home-remit">
        <div className="frame home-remit-inner" id="stats">
          <p><strong>Upstream energy P&amp;L</strong><span>S&amp;P Global · Post-merger integration</span></p>
          <p><strong>Maritime software strategy</strong><span>ABS Group · Transition to subscriptions</span></p>
          <Link className="inline-link" href="/biography/">Executive biography <span aria-hidden="true">↗</span></Link>
        </div>
      </div>

      <section className="frame home-work" id="accompl" aria-labelledby="work-title">
        <article className="home-feature" id="phoenix">
          <header className="home-feature-heading">
            <p className="kicker" id="about">Project Phoenix · intelliSPEC</p>
            <h2 id="work-title">Expanding intelliSPEC from inspection into asset management</h2>
          </header>
          <figure className="home-feature-art">
            <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} sizes="(max-width: 720px) 90vw, (max-width: 1450px) 90vw, 1312px" />
            <figcaption>Illustrative industrial scene</figcaption>
          </figure>
          <div className="home-feature-copy">
            <p className="home-feature-lead">An inspection can tell you what’s wrong. To act, you need the history of that equipment in front of you.</p>
            <div>
              <p id="phoenix-results">I made the shared asset record the foundation for that expansion. Project Phoenix gives teams one place to find inspection schedules and supporting documents before deciding what action to take.</p>
              <div className="actions">
                <Link className="inline-link" href={phoenixPath}>Read the Phoenix case study <span aria-hidden="true">↗</span></Link>
                <Link className="inline-link" id="ai-dlc" href="/operating-model/">AI-DLC operating model <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </div>
        </article>

        <section className="home-business" aria-labelledby="commercial-title">
          <h2 id="commercial-title">Decisions that shaped the business</h2>
          <div className="home-business-grid">
            <article id="sp-case">
              <p className="kicker">S&amp;P Global</p>
              <h3>Consolidating after the merger</h3>
              <p>With responsibility for the upstream energy P&amp;L, I backed moving products onto a shared subscription platform. The aim was to grow subscription revenue without carrying the operating cost of separate platforms.</p>
              <Link className="inline-link" href="/biography/#sp-global">S&amp;P Global experience <span aria-hidden="true">↗</span></Link>
            </article>
            <article id="abs-case">
              <p className="kicker">ABS Group</p>
              <h3>Moving fleet software to subscriptions</h3>
              <p>I moved fleet management products to cloud subscriptions. I used customer feedback and usage data to decide which products to expand.</p>
              <Link className="inline-link" href="/biography/#abs-group">ABS Group experience <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
        </section>
      </section>

      <section className="home-profile" id="core-comp" aria-labelledby="profile-title">
        <div className="frame home-profile-grid">
          <h2 id="profile-title">How I weigh growth, cost, and risk</h2>
          <div>
            <p>Before committing more capital, I ask what customers will pay for, what it costs to deliver, and what could go wrong. I name an owner, agree on how to measure progress, and set the conditions for expanding or stopping.</p>
            <div className="actions" id="credentials">
              <Link className="inline-link" href="/biography/">Executive biography <span aria-hidden="true">↗</span></Link>
              <Link className="inline-link" id="skills" href="/leadership/">Leadership record <span aria-hidden="true">↗</span></Link>
              <Link className="inline-link" id="education" href="/leadership/#education">Education and affiliations <span id="volunteering" aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="frame home-perspectives" id="insights" aria-labelledby="insights-title">
        <div className="home-perspectives-copy" id="podcast">
          <p className="kicker">EPC Conference · Featured interview</p>
          <h2 id="insights-title">Beyond the AI hype</h2>
          <p>At the EPC Conference in Houston, I explained how I evaluate industrial AI. Start with one operating decision, give reviewers the records behind the recommendation, and measure what changes before expanding.</p>
          <Link className="inline-link" href={watchPath}>Watch the interview <span aria-hidden="true">↗</span></Link>
        </div>
        <Link className="home-interview-poster" href={watchPath} aria-label="Watch Beyond the AI hype">
          <Image src="/assets/podcast-poster.webp" alt="" width={480} height={360} />
        </Link>
        <p className="home-reading"><a href={interview}>Inspection to action</a><a href={rolloutArticle}>Roll out one unit first</a><a href={linkedinArticle}>No Citation, No Trust</a></p>
      </section>
    </main>
  );
}
