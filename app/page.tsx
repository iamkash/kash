import Image from "next/image";
import Link from "next/link";
import { CredentialIcon } from "./components/credential-icon";
import { PodcastExcerpts } from "./components/podcast-excerpts";
import { PortfolioMotion } from "./components/portfolio-motion";
import { StructuredProfile } from "./components/structured-profile";
import { interview, linkedinArticle, phoenixPath, press, profileMetadata, rolloutArticle } from "./profile";

export const metadata = profileMetadata("/");

const certifications = [
  "Project Management Professional (PMP)", "Product Management Certified (PMC)",
  "Lean Six Sigma Green Belt (LSSGB)", "EQ-i 2.0 Certified Practitioner",
  "Certified Scrum Master (CSM)", "SAFe Program Consultant (SPC)",
  "TOGAF Certified Enterprise Architect", "AWS Certified Solutions Architect – Professional",
  "ITIL v3 Certified", "SOA Solution Designer", "Certified Generative AI Strategist", "Green IT Certified"
];

const priorities = [
  {
    name: "Corporate strategy",
    description: "I managed the upstream energy P&L and annual IT budget at S&P Global.",
    source: "/biography/#sp-global"
  },
  {
    name: "Business transformation",
    description: "At S&P Global, I consolidated upstream energy products after the merger to grow subscription revenue and reduce operating costs.",
    source: "#sp-case"
  },
  {
    name: "AI-enabled transformation",
    description: "In Phoenix, I moved testing and review earlier so teams could catch problems before release.",
    source: "#ai-dlc"
  },
  {
    name: "GSD",
    description: "In Phoenix, I broke the roadmap into smaller releases that teams could test from start to finish.",
    source: "#phoenix"
  },
  {
    name: "Growth mindset",
    description: "I introduced coaching groups and leadership forums at ABS Group to develop and retain talent.",
    source: "/biography/#abs-group"
  },
  {
    name: "AI investment & oversight",
    description: "Before expanding inspection AI, I look for traceable answers, appropriate access controls, and time saved in the field.",
    source: linkedinArticle
  }
] as const;

const companyMarks = {
  intellispec: { width: 360, height: 110 },
  "pk-companies": { width: 243, height: 156 },
  calonji: { width: 156, height: 156 },
  "sp-global": { width: 360, height: 78 },
  "abs-group": { width: 360, height: 65 },
};

const roles = [
  { company: "intelliSPEC", mark: "intellispec", dates: "2026 – Present", title: "President", detail: "Lead growth and investment in enterprise asset management.", href: press },
  { company: "PK Companies & PK Technology", mark: "pk-companies", dates: "Joined in 2025", title: "Vice President of Technology", detail: "Joined to develop intelliSPEC’s tools for field inspections and asset integrity.", href: "/biography/#intellispec" },
  { company: "Calonji", mark: "calonji", dates: "Founded in 2025", title: "Founder, CEO & CTO", detail: "Set product strategy and planned the launch of MedAlly, a healthcare software product.", href: "https://www.calonji.com/about" },
  { company: "S&P Global · Commodity Insights", mark: "sp-global", dates: "2023 – 2025", title: "Vice President of Software Engineering and Acting CTO", detail: "Led the integration of upstream energy software after the merger.", href: "/biography/#sp-global" },
  { company: "ABS Group · Nautical Systems", mark: "abs-group", dates: "2019 – 2023", title: "Global Head of Technology", detail: "Moved fleet management products to subscriptions.", href: "/biography/#abs-group" },
  { company: "Mercury Insurance Group and ABS Nautical Systems", dates: "2007 – 2019", title: "Engineering and product leadership", detail: "Worked on insurance systems before leading maritime software development.", href: "/biography/#early-career" }
] as const;

export default function Home() {
  return (
    <main id="main" className="executive-home">
      <StructuredProfile path="/" />
      <PortfolioMotion />
      <section className="hero executive-hero" id="home" aria-labelledby="name">
        <div className="frame executive-cover">
          <div className="hero-copy">
            <p className="kicker">President, intelliSPEC</p>
            <h1 id="name">Kashif <br />Mohammed</h1>
            <p className="cover-thesis">I’m Kash. At intelliSPEC, we make software that helps industrial operators turn inspection findings into maintenance decisions.</p>
          </div>
          <div className="cover-proof" id="stats">
            <p className="cover-remit">Upstream energy P&amp;L leadership</p>
            <Link href="/biography/#sp-global" className="cover-attribution">S&amp;P Global Commodity Insights · 2023–2025 <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="actions cover-actions">
            <Link className="action" href="/executive-summary/">Executive summary <span aria-hidden="true">↗</span></Link>
            <a className="inline-link" href="#accompl">Business results <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="portrait executive-portrait">
            <Image src="/assets/portrait-cover.webp" alt="Kashif Mohammed" width={1200} height={1200} preload />
          </figure>
        </div>
      </section>

      <section className="section transformations" id="accompl" aria-labelledby="impact-title">
        <div className="frame">
          <div className="transformation-opening">
            <h2 id="impact-title">Business results</h2>
            <p>Post-merger integration, subscription strategy, and expansion into asset management.</p>
          </div>
          <article className="case-feature" id="sp-case">
            <div>
              <p className="kicker">S&amp;P Global · Post-merger integration</p>
              <h3>A shared subscription platform after the merger</h3>
              <p>I backed consolidating upstream energy products to grow subscription revenue and reduce operating costs.</p>
              <Link className="inline-link" href="/biography/#sp-global">S&amp;P Global transformation <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="consolidation" aria-label="Legacy platforms consolidated into one subscription platform">
              <div className="consolidation-flow" aria-hidden="true">
                <div className="legacy-platforms">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
                <div className="flow-arrow">→</div>
                <div className="unified-platform"><span /></div>
              </div>
              <div className="flow-caption"><span>Legacy platforms</span><span>One subscription platform</span></div>
            </figure>
          </article>
          <div className="case-pair">
            <article id="abs-case">
              <figure className="story-visual">
                <Image src="/assets/transformations/maritime.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative maritime scene</figcaption>
              </figure>
              <p className="kicker">ABS Group · Commercial growth</p>
              <h3>Subscription growth in maritime software</h3>
              <p>I moved fleet management products to cloud subscriptions and used customer feedback and usage data to decide where to expand.</p>
              <Link className="inline-link" href="/biography/#abs-group">ABS Group transformation <span aria-hidden="true">↗</span></Link>
            </article>
            <article>
              <figure className="story-visual">
                <Image src="/assets/industry.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative industrial scene</figcaption>
              </figure>
              <p className="kicker">intelliSPEC · Growth strategy</p>
              <h3>Beyond inspection software</h3>
              <p>Inspection software tells teams what they found. I’m expanding intelliSPEC to help them manage the equipment those findings describe.</p>
              <a className="inline-link" href="#about">Current mandate <span aria-hidden="true">↓</span></a>
            </article>
          </div>
          <article className="ai-proof" aria-labelledby="ai-proof-title">
            <div>
              <p className="kicker">S&amp;P Global · AI-assisted delivery</p>
              <h3 id="ai-proof-title">AI assistance in software delivery</h3>
              <p>I introduced AI assistance into software delivery at S&amp;P Global to reduce release lead time and free up development capacity.</p>
            </div>
          </article>
          <article className="phoenix-case" id="phoenix" aria-labelledby="phoenix-title">
            <header className="phoenix-cover">
              <figure className="phoenix-photo story-visual">
                <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative field scene</figcaption>
              </figure>
              <div className="phoenix-intro">
                <p className="kicker">intelliSPEC · Business transformation</p>
                <h2 id="phoenix-title">Project Phoenix</h2>
                <p>Inspection schedules and documents now link to the asset record. Teams built condition views and navigation behind rollout controls.</p>
                <a className="action" href="#phoenix-results">See Phoenix milestones <span aria-hidden="true">↓</span></a>
                <Link className="inline-link" href={phoenixPath}>Read the full case study <span aria-hidden="true">↗</span></Link>
              </div>
            </header>
            <div className="phoenix-body">
              <section className="phoenix-results" id="phoenix-results" aria-labelledby="phoenix-results-title">
                <h3 id="phoenix-results-title">What teams built and approved</h3>
                <dl className="phoenix-tracks">
                  <div>
                    <dt>One asset record</dt>
                    <dd>Teams linked schedules and documents to the asset and built Asset Graph navigation and condition views behind rollout controls.</dd>
                  </div>
                  <div>
                    <dt>AI quality and cost design</dt>
                    <dd>The approved design sets spending limits and specifies how to track usage and test answers.</dd>
                  </div>
                  <div>
                    <dt>Release checks</dt>
                    <dd>Teams document what a change must do and run automated checks for reviewers before release.</dd>
                  </div>
                </dl>
                <p className="phoenix-evidence">The program records cover implementation and approvals. Measuring time from finding to decision requires field data after rollout.</p>
              </section>
              <div className="phoenix-lead">
                <div>
                  <h3>The business problem</h3>
                  <p>When inspection findings and equipment history sit in different systems, teams have to piece together the record before they can decide whether to monitor or repair the equipment.</p>
                </div>
                <div>
                  <h3>How I led the change</h3>
                  <p>I made the asset record the starting point. I also set rules for what AI can cost, how we check its answers, and who approves a release.</p>
                  <a className="inline-link" href="#ai-dlc">Explore the operating model <span aria-hidden="true">↓</span></a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section operating-approach" id="ai-dlc" aria-labelledby="approach-title">
        <div className="frame">
          <div className="approach-feature">
            <header className="approach-intro">
              <div>
                <p className="kicker">Project Phoenix · Operating model</p>
                <h2 id="approach-title">AI-enabled transformation</h2>
              </div>
              <div className="approach-brief">
                <p className="approach-lead">Who decides a change is ready?</p>
                <p>In AI-DLC, my operating model for AI-enabled transformation, AI helps teams prepare and test changes. A person reviews the results and approves each release.</p>
                <a className="inline-link" href="#phoenix-results">See Phoenix milestones <span aria-hidden="true">↑</span></a>
              </div>
            </header>
            <figure className="workflow-figure">
              <p className="workflow-subject">Illustrative example · Industrial pump inspection</p>
              <div className="workflow-controls" aria-label="3D visualization stages" hidden>
                <button type="button" data-workflow-step="0" aria-pressed="false">Inspect</button>
                <button type="button" data-workflow-step="1" aria-pressed="false">Explode view</button>
                <button type="button" data-workflow-step="2" aria-pressed="false">Decide</button>
              </div>
              <div className="mandate-art">
                <Image src="/assets/transformations/workflow.webp" alt="Illustrative industrial pump assembly with marked inspection points" width={1440} height={810} />
                <canvas aria-hidden="true" />
              </div>
              <figcaption>
                <div><strong>Inspection evidence</strong><span>Open the reading and equipment history together.</span></div>
                <div><strong>AI-assisted analysis</strong><span>AI flags the unusual reading and cites the records behind its recommendation.</span></div>
                <div><strong>Human decision</strong><span>An engineer decides whether to investigate, monitor, or intervene.</span></div>
              </figcaption>
            </figure>
          </div>
          <h3 className="workflow-example">How I run a release</h3>
          <dl className="approach-steps">
            <div><dt>Set the goal</dt><dd>Name the owner and agree on how to tell whether the change works.</dd></div>
            <div><dt>Test one change at a time</dt><dd>Use AI to help build and test it. Require more checks for higher-risk releases.</dd></div>
            <div><dt>Review and roll out</dt><dd>Have the owner sign off. Start with a limited rollout when the risk warrants it.</dd></div>
          </dl>
          <div className="operating-measures">
            <h3>What I measure</h3>
            <dl>
              <div><dt>Delivery</dt><dd>Time from agreeing on a goal to passing the release checks.</dd></div>
              <div><dt>Quality</dt><dd>Defects after release, rollback rate, and the effort needed to verify changes.</dd></div>
              <div><dt>Adoption</dt><dd>Whether teams use the change in the field. For AI, check answer quality and cost as well.</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="section" id="core-comp" aria-labelledby="competencies-title">
        <div className="frame editorial">
          <div className="side-heading">
            <h2 id="competencies-title">Executive leadership</h2>
          </div>
          <div>
            <dl className="priorities">
              {priorities.map(({ name, description, source }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{description} <a className="competency-evidence" href={source} aria-label={`Related work for ${name}`}>Related work <span aria-hidden="true">↗</span></a></dd>
                </div>
              ))}
            </dl>
            <details className="disclosure" id="skills">
              <summary>Technology leadership</summary>
              <p>I oversee spending on product development, cybersecurity, and service reliability, and set rules for how teams use AI.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="mandate section" id="about" aria-labelledby="mandate-title">
        <div className="frame editorial">
          <div>
            <p className="kicker">Current mandate</p>
            <Image className="mandate-company-logo" src="/assets/affiliation-logos/intellispec.webp" alt="intelliSPEC" width={360} height={110} />
          </div>
          <div>
            <h2 id="mandate-title">Growing intelliSPEC</h2>
            <p>I prioritize products that help inspection, integrity, and compliance teams decide which equipment needs attention and when.</p>
            <a href={press} className="inline-link">Appointment announcement <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="profile-introduction" aria-labelledby="profile-introduction-title">
        <div className="frame profile-introduction-grid">
          <h2 id="profile-introduction-title">Executive biography</h2>
          <div>
            <p>I led the integration of S&amp;P Global’s upstream energy software after its merger and helped build a maritime subscription business at ABS Group.</p>
            <div className="actions">
              <Link className="inline-link" href="/biography/">Read the full biography <span aria-hidden="true">↗</span></Link>

            </div>
          </div>
        </div>
      </section>

      <section className="section experience" id="credentials" aria-labelledby="experience-title">
        <div className="frame editorial">
          <div className="side-heading">
            <h2 id="experience-title">Leadership record</h2>
            <Link className="inline-link" href="/biography/">Read the biography <span aria-hidden="true">↗</span></Link>
          </div>
          <ol className="roles" role="list">
            {roles.map((role) => (
              <li key={role.company} className="role">
                <div className="role-meta">
                  <p>{role.company}</p><span>{role.dates}</span>
                </div>
                {"mark" in role && <Image className="role-company-logo" data-mark={role.mark} src={`/assets/affiliation-logos/${role.mark}.webp`} alt="" {...companyMarks[role.mark]} />}
                <h3><a href={role.href}>{role.title} <span aria-hidden="true">↗</span></a></h3>
                <p>{role.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section insights" id="insights" aria-labelledby="insights-title">
        <div className="frame">
          <h2 id="insights-title">Perspectives</h2>
          <PodcastExcerpts />
          <article className="feature-grid feature-interview">
            <figure className="interview-image">
              <Image src="/assets/industry.webp" alt="" width={1200} height={800} />
              <figcaption>Illustrative image</figcaption>
            </figure>
            <div>
              <p className="kicker">The Energy Year · Interview</p>
              <h3>Inspection to action</h3>
              <p>I spoke with The Energy Year about how industrial teams act on inspection findings.</p>
              <a className="inline-link" href={interview}>Read the interview <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <ul className="writing" role="list">
            <li>
              <a className="writing-entry" href={rolloutArticle}>
                <p className="kicker">intelliSPEC · Change management</p>
                <h3>Roll out one unit first. Then the site.</h3>
                <p>How to test a change with one crew before introducing it across the site.</p>
                <span className="writing-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a className="writing-entry" href={linkedinArticle}>
                <p className="kicker">LinkedIn · AI governance</p>
                <h3>No Citation, No Trust</h3>
                <p>Three checks before expanding inspection AI: citations, access permissions, and time saved.</p>
                <span className="writing-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className="section education-profile" id="education" aria-labelledby="education-title">
        <div className="frame">
          <header className="education-header">
            <h2 id="education-title">Education &amp; affiliations</h2>

          </header>
          <div className="education-degrees">
            <h3 className="kicker">Degrees</h3>
            <ol className="education-timeline">
              <li>
                <div className="credential-milestone"><time dateTime="2005">2005</time><CredentialIcon kind="engineering" /></div>
                <h4>BTech</h4>
                <p>Electronics and Communications Engineering</p>
                <p className="credential-school">Jawaharlal Nehru Technological University</p>
              </li>
              <li>
                <div className="credential-milestone"><time dateTime="2007">2007</time><CredentialIcon kind="education" /></div>
                <h4>MS</h4>
                <p>Computer Engineering</p>
                <p className="credential-school">University of Houston–Clear Lake</p>
                <Image className="credential-logo credential-logo-uhcl" src="/assets/affiliation-logos/uhcl.webp" alt="" width={317} height={72} />
              </li>
              <li className="education-mba">
                <div className="credential-milestone"><time dateTime="2023">2023</time><CredentialIcon kind="business" /></div>
                <h4>MBA</h4>
                <p>McCombs School of Business</p>
                <p className="credential-school">The University of Texas at Austin</p>
                <Image className="credential-logo credential-logo-mccombs" src="/assets/affiliation-logos/mccombs.webp" alt="" width={682} height={72} />
              </li>
            </ol>
          </div>
          <div className="education-service" id="volunteering">
            <h3 className="service-hub"><CredentialIcon kind="links" /> Affiliations &amp; service</h3>
            <div className="service-branches">
              <section>
                <h4><CredentialIcon kind="voice" /> Industry advocacy</h4>
                <dl><div><dt>Gartner</dt><dd>Software Engineering Ambassador</dd></div></dl>
              </section>
              <section>
                <h4><CredentialIcon kind="leadership" /> Leadership networks</h4>
                <dl>
                  <div><dt>CIO/CTO Leadership Council</dt><dd>Member</dd></div>
                  <div><dt>McCombs Negotiations Organization</dt><dd>Vice President of Technology</dd></div>
                </dl>
              </section>
              <section>
                <h4><CredentialIcon kind="mentor" /> Mentorship &amp; judging</h4>
                <dl>
                  <div>
                    <dt>Startupbootcamp Global Accelerator</dt><dd>Mentor</dd>
                    <Image className="service-company-logo" src="/assets/affiliation-logos/startupbootcamp.webp" alt="" width={360} height={112} />
                    <p className="logo-credit"><a href="https://commons.wikimedia.org/wiki/File:SBC_global_logo-trimmed_(1).png">2014 logo by Camillesbc</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · resized</p>
                  </div>
                  <div><dt>Global Hackathon Series</dt><dd>Judge</dd></div>
                </dl>
              </section>
            </div>
          </div>
          <div className="education-details">
            <details className="disclosure">
              <summary><CredentialIcon kind="certificate" /> Professional certifications</summary>
              <ul>{certifications.map((certification) => <li key={certification}>{certification}</li>)}</ul>
            </details>
            <details className="disclosure">
              <summary><CredentialIcon kind="links" /> Additional affiliations</summary>
              <ul><li>McCombs School of Business</li><li>Maritime Executive</li><li>PMI Clear Lake/Galveston Chapter</li></ul>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
