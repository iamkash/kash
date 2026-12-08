import Image from "next/image";
import Link from "next/link";
import { StructuredProfile } from "../components/structured-profile";
import { interview, linkedinArticle, phoenixPath, press, profileMetadata, resume } from "../profile";

export const metadata = profileMetadata("/biography/");

export default function Biography() {
  return (
    <main id="main">
      <StructuredProfile path="/biography/" />
      <header className="biography-header">
        <div className="frame biography-cover">
          <div>
            <p className="kicker">Executive biography</p>
            <h1>Kashif Mohammed</h1>
            <p>President of intelliSPEC and founder, CEO, and CTO of Calonji.</p>
            <div className="actions">
              <a className="action" href={resume}>Download résumé <span aria-hidden="true">↗</span></a>
              <Link className="inline-link" href="/#credentials">Leadership experience <span aria-hidden="true">↗</span></Link>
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
        <p className="bio-intro">Kashif I. Mohammed, known as Kash, is President of intelliSPEC. He sets the company’s strategy for expanding its industrial software business. From 2023 to 2025, he held $500 million in P&amp;L responsibility for the upstream energy portfolio within S&amp;P Global Commodity Insights, as reported in his executive résumé.</p>

        <section id="intellispec">
          <h2>Leading intelliSPEC</h2>
          <p>Mohammed joined PK Companies and PK Technology as Vice President of Technology in 2025 to advance intelliSPEC. In February 2026, intelliSPEC named him president with a mandate to expand the enterprise software business and evolve its inspection and compliance platform into a broader offering for industrial asset management.</p>
          <p>His focus is the decision that follows an inspection. When an inspector flags a finding, reliability and integrity teams need to know which asset it concerns, see its history, and decide whether to monitor, repair, or escalate. Mohammed has described how connecting those workflows can shorten the time between a finding and a response.</p>
          <p className="source-note"><a href={press}>intelliSPEC appointment announcement</a> · <a href={interview}>Interview with The Energy Year</a></p>
        </section>

        <section id="sp-global">
          <h2>P&amp;L and integration at S&amp;P Global</h2>
          <p>From 2023 to 2025, Mohammed served as Vice President of Software Engineering and acting CTO for the upstream energy portfolio within Commodity Insights. His résumé lists $500 million in P&amp;L responsibility for the upstream energy portfolio and a $20 million annual IT operating budget. He led a global organization of more than 250 engineers through post-merger integration.</p>
          <p>His résumé reports $30 million in net-new revenue and $4 million in annual operating expense relief from consolidating more than 40 legacy platforms into a multi-tenant SaaS stack. The program reached payback in 15 months. He also advised the board on capital allocation for AI and on platform governance.</p>
          <p className="source-note"><a href="/Kash.M.Resume.pdf#page=2">Executive résumé · S&amp;P Global results</a></p>
        </section>

        <section id="abs-group">
          <h2>Maritime software at ABS Group</h2>
          <p>Mohammed became Global Head of Technology for Nautical Systems development in 2019. He led the transition of fleet management software toward cloud SaaS, linked product usage data to customer expansion, and established delivery practices that supported a global engineering organization. His résumé reports $10 million in annual recurring revenue and 120% net revenue retention for the new SaaS portfolio. It also reports a 25% increase in internal promotion rates and a 20% reduction in attrition after he introduced leadership forums and coaching cohorts.</p>
          <p>Earlier, he led maritime software development through E-Business International, working on vessel performance, fleet operations, classification, and survey planning. The ABS Nautical Systems Global User Conference listed him among its speakers.</p>
          <p className="source-note"><a href="/Kash.M.Resume.pdf#page=2">Executive résumé · ABS Group results</a> · <a href="https://events.hubilo.com/21st-annual-nautical-systems-global-user-conference/register">ABS conference speaker roster</a></p>
        </section>

        <section id="calonji">
          <h2>Founding Calonji</h2>
          <p>In 2025, Mohammed founded Calonji, which lists him as CEO and CTO. He led product strategy and early go-to-market planning for MedAlly, a software platform for clinical workflows. The product work centered on fitting assistance into clinicians’ routines, connecting with existing systems, and keeping clinical decisions with the people responsible for them.</p>
          <p className="source-note"><a href="https://www.calonji.com/about">Calonji leadership profile</a></p>
        </section>

        <section id="early-career">
          <h2>From engineering to product leadership</h2>
          <p>Mohammed grew up in India and moved to Houston in 2005 for graduate study in computer engineering. He began his US career with ObjectWin Technologies, working on underwriting systems for Mercury Insurance Group. He later took on product and software delivery responsibilities at Mercury across quoting, underwriting, and customer-facing digital channels.</p>
          <p>In 2014 he moved into maritime technology, where the work broadened from software delivery to product strategy and the modernization of systems used in ship and fleet operations.</p>
        </section>

        <section id="leadership">
          <h2>How he leads</h2>
          <p>Mohammed’s approach starts with a business objective, an accountable owner, and a way to measure progress. He evaluates investments against revenue, operating cost, reliability, and risk. For product development, that means starting with customer needs, setting a measurable launch objective, and reviewing adoption and business results after release.</p>
          <p>At intelliSPEC, he applies that discipline to AI-assisted delivery by requiring explicit outcomes, review evidence, and a handoff to the team responsible for field validation. In his LinkedIn writing about industrial AI, he argues that inspectors and engineering leaders should be able to examine the records behind an answer before using it to make a decision.</p>
          <p className="source-note"><a href={linkedinArticle}>No Citation, No Trust: The Standard for Inspection AI</a></p>
        </section>

        <section id="phoenix-operating-model">
          <h2>What is Project Phoenix at intelliSPEC?</h2>
          <p>Project Phoenix is intelliSPEC’s program to expand inspection workflows into enterprise asset management. It brings inspection schedules, asset history, and supporting documents together so teams have the evidence they need to decide what to do after a finding.</p>
          <p>Mohammed uses his proprietary AI-enabled transformation model to give each change a business outcome, a named owner, and acceptance criteria. AI helps teams prepare and test changes. People review the evidence and decide when a change is ready to release.</p>
          <p className="source-note"><Link href={phoenixPath}>Project Phoenix case study</Link> · <Link href="/#ai-dlc">AI-enabled transformation operating model</Link></p>
        </section>

        <section id="education">
          <h2>Education and community</h2>
          <p>Mohammed holds an MBA from the McCombs School of Business at The University of Texas at Austin, a master’s degree in computer engineering from the University of Houston–Clear Lake, and a bachelor’s degree in electronics and communications engineering from Jawaharlal Nehru Technological University.</p>
          <p>His published résumé lists mentorship through Startupbootcamp, software engineering ambassadorship with Gartner, and participation in CIO and CTO leadership forums.</p>
          <p className="source-note"><a href="/Kash.M.Resume.pdf#page=3">Executive résumé · education and affiliations</a></p>
        </section>
      </article>
      </div>
    </main>
  );
}
