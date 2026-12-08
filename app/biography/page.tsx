import Image from "next/image";
import Link from "next/link";
import { PortfolioMotion } from "../components/portfolio-motion";
import { StructuredProfile } from "../components/structured-profile";
import { absConference, interview, linkedinArticle, phoenixPath, press, profileMetadata } from "../profile";

export const metadata = profileMetadata("/biography/");

export default function Biography() {
  return (
    <main id="main" tabIndex={-1}>
      <StructuredProfile path="/biography/" />
      <PortfolioMotion />
      <header className="biography-header">
        <div className="frame biography-cover">
          <div>
            <p className="kicker">Executive biography</p>
            <h1>Kashif Mohammed</h1>
            <p className="biography-position">President, intelliSPEC</p>
            <p>He leads intelliSPEC’s expansion into enterprise asset management. At S&amp;P Global, he held upstream energy P&amp;L responsibility and led post-merger software integration.</p>
            <div className="actions">
              <Link className="action" href="/executive-summary/">One-page executive summary <span aria-hidden="true">↗</span></Link>
              <Link className="inline-link" href="/leadership/#credentials">Leadership experience <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <figure className="biography-portrait">
            <Image src="/assets/portrait-cover.webp" alt="Kashif Mohammed" width={1200} height={1200} preload />
          </figure>
        </div>
      </header>
      <div className="frame section editorial biography-layout">
        <nav className="side-heading biography-nav" aria-label="Biography sections">
          <p className="kicker">In this biography</p>
          <a href="#intellispec">intelliSPEC and PK Companies</a>
          <a href="#sp-global">S&amp;P Global</a>
          <a href="#abs-group">ABS Group</a>
          <a href="#calonji">Calonji</a>
          <a href="#early-career">Early career</a>
          <a href="#leadership">Leadership approach</a>
          <a href="#phoenix-operating-model">Project Phoenix</a>
          <a href="#education">Education and community</a>
        </nav>
      <article className="biography-copy" aria-label="Kashif Mohammed career and leadership">

        <section id="intellispec">
          <h2>Leading intelliSPEC</h2>
          <p>Kash joined PK Companies and PK Technology as Vice President of Technology in 2025. intelliSPEC announced his appointment as President on February 5, 2026, citing more than 20 years of experience in enterprise transformation. His mandate was to grow the business beyond inspection and compliance into industrial asset management.</p>
          <p>In an interview with The Energy Year, he explained how giving reliability and integrity teams the inspection findings and equipment history together can help them respond sooner.</p>
          <p className="source-note"><a href={press}>intelliSPEC appointment announcement</a> · <a href={interview}>Interview with The Energy Year</a></p>
        </section>

        <section id="sp-global">
          <h2>P&amp;L and integration at S&amp;P Global</h2>
          <p>From 2023 to 2025, Kash served as Vice President of Software Engineering and acting CTO for the upstream energy portfolio within Commodity Insights. He managed the upstream energy P&amp;L and annual IT budget and led a global engineering team through post-merger integration.</p>
          <p>He brought legacy products onto a shared subscription platform to support subscription growth and reduce operating costs.</p>
            <figure className="consolidation" aria-label="Legacy platforms consolidated into one subscription platform">
              <div className="consolidation-flow" aria-hidden="true">
                <div className="legacy-platforms">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
                <div className="flow-arrow">→</div>
                <div className="unified-platform"><span /></div>
              </div>
              <div className="flow-caption"><span>Legacy platforms</span><span>One subscription platform</span></div>
            </figure>
        </section>

        <section id="abs-group">
          <h2>Maritime software at ABS Group</h2>
          <p>Kash became Global Head of Technology for Nautical Systems development in 2019. He moved fleet management products to cloud subscriptions and used usage data to decide where to expand. He also introduced leadership forums and coaching groups.</p>
          <p>Earlier, he led maritime software development through E-Business International, working on vessel performance, fleet operations, classification, and survey planning. The ABS Nautical Systems Global User Conference listed him among its speakers.</p>
          <p className="source-note"><a href={absConference}>ABS Group’s 2021 Nautical Systems conference</a></p>
        </section>

        <section id="calonji">
          <h2>Founding Calonji</h2>
          <p>In 2025, Kash founded Calonji, which lists him as CEO and CTO. He set product strategy and planned the launch of MedAlly. The software was designed to work alongside the systems clinicians already use and leave clinical decisions with clinicians.</p>
          <p className="source-note"><a href="https://www.calonji.com/about">Calonji leadership profile</a></p>
        </section>

        <section id="early-career">
          <h2>From engineering to product leadership</h2>
          <p>Kash grew up in India and moved to Houston in 2005 for graduate study in computer engineering. He began his US career with ObjectWin Technologies, working on underwriting systems for Mercury Insurance Group. At Mercury, he later worked on products for quoting, underwriting, and online customer service.</p>
          <p>He moved into maritime software in 2014 and took on product strategy for ship and fleet operations.</p>
        </section>

        <section id="leadership">
          <h2>Investment and oversight</h2>
          <p>Kash weighs product investments against revenue potential, operating cost, reliability, and risk. He names an owner, agrees on what success would look like, and uses customer adoption and operating results to decide whether to expand.</p>
          <p>In his writing on industrial AI, he argues that inspectors should be able to open the records an answer cites before acting on it.</p>
          <p className="source-note"><a href={linkedinArticle}>No Citation, No Trust: The Standard for Inspection AI</a></p>
        </section>

        <section id="phoenix-operating-model">
          <h2>What is Project Phoenix at intelliSPEC?</h2>
          <p>Project Phoenix is intelliSPEC’s effort to put inspection schedules, condition, and supporting documents on a shared asset record.</p>
          <p>Phoenix uses Kash’s proprietary AI-DLC model. AI helps teams test changes, and a person signs off before release.</p>
          <p className="source-note"><Link href={phoenixPath}>Project Phoenix case study</Link> · <Link href="/operating-model/">AI-enabled transformation operating model</Link></p>
        </section>

        <section id="education">
          <h2>Education and community</h2>
          <p>Kash holds an MBA from the McCombs School of Business at The University of Texas at Austin, a master’s degree in computer engineering from the University of Houston–Clear Lake, and a bachelor’s degree in electronics and communications engineering from Jawaharlal Nehru Technological University.</p>
          <p>He has mentored through Startupbootcamp, served as a software engineering ambassador with Gartner, and participated in CIO and CTO leadership forums.</p>
        </section>
      </article>
      </div>
    </main>
  );
}
