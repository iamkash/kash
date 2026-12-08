import Image from "next/image";
import Link from "next/link";
import { CredentialIcon } from "./components/credential-icon";
import { PodcastExcerpts } from "./components/podcast-excerpts";
import { PortfolioMotion } from "./components/portfolio-motion";
import { StructuredProfile } from "./components/structured-profile";
import { interview, linkedinArticle, phoenixPath, press, profileMetadata, resume, rolloutArticle } from "./profile";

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
    description: "I held responsibility for a $500M upstream energy P&L and a $20M annual IT budget at S&P Global. At intelliSPEC, I’m directing investment toward enterprise asset management for inspection, integrity, and compliance teams.",
    source: "#about"
  },
  {
    name: "Business transformation",
    description: "At S&P Global, I backed the consolidation of more than 40 upstream energy platforms. The investment reached payback in 15 months and improved divisional EBITDA margin by 140 basis points.",
    source: "#sp-case"
  },
  {
    name: "AI-enabled transformation",
    description: "In Project Phoenix, I used my operating model to move review and testing earlier. Teams use AI to prepare, build, and test changes. People own the outcome and make the release decision.",
    source: "#ai-dlc"
  },
  {
    name: "GSD",
    description: "I give teams a clear outcome, an owner, and a definition of done. In Phoenix, that meant breaking the platform roadmap into changes teams could verify end to end, then using evidence to decide what was ready to advance.",
    source: "#phoenix"
  },
  {
    name: "Growth mindset",
    description: "At ABS Group, I used leadership forums, coaching cohorts, and operating goals to develop talent. My résumé reports a 25% increase in internal promotion rates and a 20% reduction in attrition.",
    source: resume + "#page=3"
  },
  {
    name: "Board & stakeholder engagement",
    description: "I advised the S&P Global board on AI capital allocation and platform governance. At intelliSPEC, I use customer operating problems to guide investment priorities.",
    source: "/biography/#leadership"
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
  { company: "intelliSPEC", mark: "intellispec", dates: "2026 – Present", title: "President", detail: "Lead the company’s growth strategy, platform investment, and expansion into enterprise asset management.", href: press },
  { company: "PK Companies & PK Technology", mark: "pk-companies", dates: "Joined in 2025", title: "Vice President of Technology", detail: "Joined to advance intelliSPEC and extend digital field data capture, project visibility, and asset integrity workflows.", href: "/biography/#intellispec" },
  { company: "Calonji", mark: "calonji", dates: "Founded in 2025", title: "Founder, CEO & CTO", detail: "Led company strategy and early go-to-market planning for MedAlly, a healthcare software platform.", href: "https://www.calonji.com/about" },
  { company: "S&P Global · Commodity Insights", mark: "sp-global", dates: "2023 – 2025", title: "Vice President of Software Engineering and Acting CTO", detail: "Led post-merger integration and investment in a shared software platform that generated $30M in net-new revenue, as reported in my résumé.", href: "/biography/#sp-global" },
  { company: "ABS Group · Nautical Systems", mark: "abs-group", dates: "2019 – 2023", title: "Global Head of Technology", detail: "Led the transition of fleet management products to subscription software and grew the maritime software portfolio.", href: "/biography/#abs-group" },
  { company: "Mercury Insurance Group and ABS Nautical Systems", dates: "2007 – 2019", title: "Engineering and product leadership", detail: "Progressed from software architecture and insurance platforms to product and engineering leadership in maritime software.", href: "/biography/#early-career" }
] as const;

export default function Home() {
  return (
    <main id="main" className="executive-home">
      <StructuredProfile path="/" />
      <PortfolioMotion />
      <section className="hero executive-hero" id="home" aria-labelledby="name">
        <div className="frame executive-cover">
          <div className="hero-copy">
            <h1 id="name">Kashif<br />Mohammed</h1>
            <p className="kicker">President, intelliSPEC</p>
            <p className="cover-thesis">I’m Kash. I lead industrial software businesses that help operators turn inspection evidence into timely, defensible decisions.</p>
          </div>
          <div className="cover-proof" id="stats">
            <div className="cover-primary"><strong>$500M</strong><span>Upstream energy P&amp;L responsibility</span></div>
            <a href={resume + "#page=2"} className="cover-attribution">S&amp;P Global Commodity Insights · 2023–2025 <span aria-hidden="true">↗</span></a>
          </div>
          <div className="actions cover-actions">
            <a className="action" href="#sp-case">Explore commercial results <span aria-hidden="true">↓</span></a>
            <Link className="inline-link" href="/biography/">Executive biography <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="portrait executive-portrait">
            <Image src="/assets/portrait-cover.webp" alt="Kashif Mohammed" width={1200} height={1200} preload />
          </figure>
        </div>
      </section>

      <section className="section transformations" id="accompl" aria-labelledby="impact-title">
        <div className="frame">
          <div className="transformation-opening">
            <h2 id="impact-title">Business transformation</h2>
            <nav aria-label="Explore the portfolio">
              <a href="#sp-case">Commercial results <span aria-hidden="true">↓</span></a>
              <a href="#phoenix">Project Phoenix <span aria-hidden="true">↓</span></a>
              <a href="#ai-dlc">Operating model <span aria-hidden="true">↓</span></a>
              <a href="#credentials">Leadership record <span aria-hidden="true">↓</span></a>
            </nav>
          </div>
          <article className="case-feature" id="sp-case">
            <div>
              <p className="kicker">S&amp;P Global · Post-merger integration</p>
              <h3>One platform for the upstream energy portfolio</h3>
              <p>I backed the consolidation of more than 40 upstream energy platforms into one subscription platform. The investment had to grow revenue and lower operating costs while keeping the business running.</p>
              <Link className="inline-link" href="/biography/#sp-global">S&amp;P Global transformation <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="consolidation" aria-label="More than 40 legacy platforms consolidated into one subscription platform, with payback in 15 months">
              <div className="consolidation-flow" aria-hidden="true">
                <div className="legacy-platforms">{Array.from({ length: 40 }, (_, index) => <i key={index} />)}</div>
                <div className="flow-arrow">→</div>
                <div className="unified-platform"><span /></div>
              </div>
              <div className="flow-caption"><span>40+ legacy platforms</span><span>One subscription platform</span></div>
              <figcaption>
                <div><strong>$30M</strong><span>Net-new revenue</span></div>
                <div><strong>$4M</strong><span>Annual expense savings</span></div>
                <div><strong>15 months</strong><span>Investment payback</span></div>
                <div><strong>+140 bps</strong><span>Divisional EBITDA margin</span></div>
              </figcaption>
              <a className="inline-link" href={resume + "#page=2"}>Reported in executive résumé <span aria-hidden="true">↗</span></a>
            </figure>
          </article>
          <div className="case-pair">
            <article>
              <figure className="story-visual">
                <Image src="/assets/transformations/maritime.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative maritime scene</figcaption>
              </figure>
              <p className="kicker">ABS Group · Commercial growth</p>
              <h3>Built a subscription business in maritime software</h3>
              <dl className="story-results">
                <div><dt>Annual recurring revenue</dt><dd>$10M</dd></div>
                <div><dt>Net revenue retention</dt><dd>120%</dd></div>
                <div><dt>Gross margin</dt><dd>75%</dd></div>
              </dl>
              <p>Moving the maritime portfolio to subscription software changed how the business earned revenue and kept customers. Product usage and customer feedback helped guide expansion.</p>
              <a className="inline-link" href={resume + "#page=2"}>Reported in executive résumé <span aria-hidden="true">↗</span></a>
              <Link className="inline-link" href="/biography/#abs-group">ABS Group transformation <span aria-hidden="true">↗</span></Link>
            </article>
            <article>
              <figure className="story-visual">
                <Image src="/assets/industry.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative industrial scene</figcaption>
              </figure>
              <p className="kicker">intelliSPEC · Growth strategy</p>
              <h3>Turning inspection data into operating decisions</h3>
              <p>As President, I’m expanding intelliSPEC from inspection workflows into enterprise asset management so operators can act on the evidence they collect.</p>
              <a className="inline-link" href="#about">Current mandate <span aria-hidden="true">↓</span></a>
            </article>
          </div>
          <article className="phoenix-case" id="phoenix" aria-labelledby="phoenix-title">
            <header className="phoenix-cover">
              <figure className="phoenix-photo story-visual">
                <Image src="/assets/transformations/phoenix.webp" alt="" width={1200} height={800} />
                <figcaption>Illustrative field scene</figcaption>
              </figure>
              <div className="phoenix-intro">
                <p className="kicker">intelliSPEC · Business transformation</p>
                <h2 id="phoenix-title">Project Phoenix</h2>
                <p>I’m leading intelliSPEC’s expansion from inspection workflows into enterprise asset management. Project Phoenix connects the platform strategy, responsible AI, and the way teams deliver change.</p>
                <a className="action" href="#phoenix-results">See the program evidence <span aria-hidden="true">↓</span></a>
                <Link className="inline-link" href={phoenixPath}>Read the full case study <span aria-hidden="true">↗</span></Link>
              </div>
            </header>
            <div className="phoenix-body">
              <div className="phoenix-lead">
                <div>
                  <h3>The business problem</h3>
                  <p>An inspection gives operators a finding. To decide what to do next, they also need the asset’s history, supporting documents, condition, and inspection schedule. When those records live in different workflows, teams have to reconstruct the picture before they can act.</p>
                </div>
                <div>
                  <h3>How I led the change</h3>
                  <p>I set the direction for intelliSPEC to expand into enterprise asset management. Phoenix gives that strategy a shared asset foundation, an approach to governing AI quality and spend, and a delivery model that gives teams clear outcomes and requires evidence at each handoff.</p>
                  <a className="inline-link" href="#ai-dlc">Explore the operating model <span aria-hidden="true">↓</span></a>
                </div>
              </div>
              <section className="phoenix-results" id="phoenix-results" aria-labelledby="phoenix-results-title">
                <h3 id="phoenix-results-title">What the program records show</h3>
                <dl className="phoenix-tracks">
                  <div>
                    <dt>One asset record</dt>
                    <dd>Inspection schedules and supporting documents are linked to the asset. Asset Graph navigation and condition views were integrated behind rollout controls.</dd>
                  </div>
                  <div>
                    <dt>AI quality and cost</dt>
                    <dd>The approved design calls for spending limits, visibility into AI usage, and evaluation of answer quality. It defines how to govern expansion as evidence comes in.</dd>
                  </div>
                  <div>
                    <dt>Accountable delivery</dt>
                    <dd>The delivery process ties each change to a business outcome and acceptance criteria. Automated checks provide evidence for human review before release.</dd>
                  </div>
                </dl>
                <p className="phoenix-evidence">Sources include the platform roadmap, asset architecture decisions, AI governance design, and the documented Phoenix delivery process.</p>
              </section>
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
                <p className="approach-lead">I start with a decision the business needs to make better.</p>
                <p>In my proprietary operating model, AI helps teams gather evidence and test changes. A named owner decides whether the evidence supports release. I use adoption, reliability, and cost to decide where to invest next.</p>
                <a className="inline-link" href="#phoenix-results">See the Phoenix program evidence <span aria-hidden="true">↑</span></a>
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
                <div><strong>Inspection evidence</strong><span>Bring the inspection reading, asset history, and supporting records into one view.</span></div>
                <div><strong>AI-assisted analysis</strong><span>Flag the anomaly and show which records support the recommendation.</span></div>
                <div><strong>Human decision</strong><span>The engineer checks the evidence and decides whether to investigate, monitor, or intervene.</span></div>
              </figcaption>
            </figure>
          </div>
          <h3 className="workflow-example">How I run the transformation</h3>
          <dl className="approach-steps">
            <div><dt>Define the business outcome</dt><dd>Tie each initiative to the platform strategy. Define the operating decision it should improve, who owns it, and what evidence will show that the change is ready.</dd></div>
            <div><dt>Deliver in verifiable increments</dt><dd>Deliver a complete piece of business value at a time. Use AI to help teams prepare, build, and test it. Scale the review and acceptance evidence to the risk of the change.</dd></div>
            <div><dt>Approve, release, and measure</dt><dd>Have people review the evidence and authorize release. Stage rollout where needed, then use adoption, reliability, and cost to decide where to invest next.</dd></div>
          </dl>
          <div className="operating-measures">
            <h3>How I judge the change</h3>
            <dl>
              <div><dt>Delivery</dt><dd>How long it takes to move from an agreed outcome to a verified change.</dd></div>
              <div><dt>Quality</dt><dd>Defects after release, rollback rate, and the effort needed to verify changes.</dd></div>
              <div><dt>Adoption</dt><dd>Whether teams use the workflow to make decisions, alongside the quality and cost of AI assistance.</dd></div>
            </dl>
          </div>
          <article className="ai-proof" aria-labelledby="ai-proof-title">
            <div>
              <p className="kicker">S&amp;P Global · AI-assisted delivery</p>
              <h3 id="ai-proof-title">What AI-assisted delivery changed</h3>
              <p>At S&amp;P Global, I embedded AI assistance in the software delivery process. That earlier initiative produced the results below, as reported in my executive résumé.</p>
              <a className="inline-link" href={resume + "#page=2"}>Reported in executive résumé <span aria-hidden="true">↗</span></a>
            </div>
            <dl className="ai-results">
              <div><dt>Increase in development velocity</dt><dd>40%</dd></div>
              <div><dt>R&amp;D capacity freed</dt><dd>~$5M</dd></div>
              <div><dt>Earlier revenue recognition per release</dt><dd>~30 days</dd></div>
            </dl>
          </article>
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
                  <dd>{description} <a className="competency-evidence" href={source} aria-label={`Evidence for ${name}`}>Evidence <span aria-hidden="true">↗</span></a></dd>
                </div>
              ))}
            </dl>
            <details className="disclosure" id="skills">
              <summary>Technology leadership</summary>
              <p>I oversee product and platform investment, AI governance, cybersecurity, and service reliability. I evaluate the work by customer adoption, operating cost, risk, and the results teams can measure.</p>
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
            <p>My mandate is to grow intelliSPEC into an enterprise software business for teams responsible for inspection, asset integrity, and compliance. I prioritize investments that help operators move faster from a finding to a maintenance decision.</p>
            <a href={press} className="inline-link">Appointment announcement <span aria-hidden="true">↗</span></a>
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
              <p>Why the value of an inspection depends on what happens after a finding, and how to get the evidence to the people who decide what to do.</p>
              <a className="inline-link" href={interview}>Read the interview <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <ul className="writing" role="list">
            <li>
              <a className="writing-entry" href={rolloutArticle}>
                <p className="kicker">intelliSPEC · Change management</p>
                <h3>Roll out one unit first. Then the site.</h3>
                <p>How to prove a new workflow with one crew before committing to a site-wide rollout.</p>
                <span className="writing-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a className="writing-entry" href={linkedinArticle}>
                <p className="kicker">LinkedIn · AI governance</p>
                <h3>No Citation, No Trust</h3>
                <p>The approval tests I’d use to check sources, enforce permissions, and measure time recovered before expanding inspection AI.</p>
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
            <a className="inline-link" href={resume + "#page=3"}>View credentials in the résumé <span aria-hidden="true">↗</span></a>
          </header>
          <div className="education-degrees">
            <h3 className="kicker">Academic path</h3>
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
