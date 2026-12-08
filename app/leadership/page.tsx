import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CredentialIcon } from "../components/credential-icon";
import { PortfolioMotion } from "../components/portfolio-motion";
import { linkedinArticle, press } from "../profile";

export const metadata: Metadata = {
  title: "Leadership Record | Kashif Mohammed",
  description: "Kashif Mohammed’s leadership experience, education, and professional affiliations.",
  alternates: { canonical: "/leadership/" }
};

const certifications = [
  "Project Management Professional (PMP)", "Product Management Certified (PMC)",
  "Lean Six Sigma Green Belt (LSSGB)", "EQ-i 2.0 Certified Practitioner",
  "Certified Scrum Master (CSM)", "SAFe Program Consultant (SPC)",
  "TOGAF Certified Enterprise Architect", "AWS Certified Solutions Architect – Professional",
  "ITIL v3 Certified", "SOA Solution Designer", "Certified Generative AI Strategist", "Green IT Certified"
];

const priorities = [
  {
    name: "P&L and capital allocation",
    description: "I managed the upstream energy P&L and annual IT budget at S&P Global. After the merger, I backed a shared platform to support recurring revenue and reduce duplicate operating costs.",
    source: "/biography/#sp-global"
  },
  {
    name: "Commercial transformation",
    description: "At ABS Group, I moved fleet software to subscriptions and used adoption and customer feedback to guide expansion.",
    source: "/biography/#abs-group"
  },
  {
    name: "AI-enabled transformation",
    description: "In Phoenix, I moved testing and review earlier so teams could catch problems before release.",
    source: "/operating-model/"
  },
  {
    name: "Execution and accountability",
    description: "In Phoenix, I broke the roadmap into smaller releases that teams could test from start to finish.",
    source: "/project-phoenix/"
  },
  {
    name: "Leadership development",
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
  { company: "intelliSPEC", mark: "intellispec", dates: "2026 – Present", title: "President", detail: "Lead intelliSPEC’s expansion from inspection software into enterprise asset management.", href: press },
  { company: "PK Companies & PK Technology", mark: "pk-companies", dates: "Joined in 2025", title: "Vice President of Technology", detail: "Joined to develop intelliSPEC’s tools for field inspections and asset integrity.", href: "/biography/#intellispec" },
  { company: "Calonji", mark: "calonji", dates: "Founded in 2025", title: "Founder, CEO & CTO", detail: "Set product strategy and planned the launch of MedAlly, a healthcare software product.", href: "https://www.calonji.com/about" },
  { company: "S&P Global · Commodity Insights", mark: "sp-global", dates: "2023 – 2025", title: "Vice President of Software Engineering and Acting CTO", detail: "Held upstream energy P&L responsibility and led software integration after the merger.", href: "/biography/#sp-global" },
  { company: "ABS Group · Nautical Systems", mark: "abs-group", dates: "2019 – 2023", title: "Global Head of Technology", detail: "Moved fleet management products to subscriptions.", href: "/biography/#abs-group" },
  { company: "Mercury Insurance Group and ABS Nautical Systems", dates: "2007 – 2019", title: "Engineering and product leadership", detail: "Worked on insurance systems before leading maritime software development.", href: "/biography/#early-career" }
] as const;

export default function Leadership() {
  return (
    <main id="main" tabIndex={-1} className="leadership-detail">
      <PortfolioMotion />
      <section className="section experience" id="credentials" aria-labelledby="experience-title">
        <div className="frame">
          <header className="leadership-record-header">
            <div>
              <h1 id="experience-title">Leadership record</h1>
              <p>Industrial software, upstream energy P&amp;L, and the shift to subscriptions.</p>
            </div>
            <div className="actions">
              <Link className="action" href="/executive-summary/">Executive summary <span aria-hidden="true">↗</span></Link>
              <Link className="inline-link" href="/biography/">Full biography <span aria-hidden="true">↗</span></Link>
            </div>
          </header>
          <ol className="roles" role="list">
            {roles.map((role) => (
              <li key={role.company} className="role">
                <div className="role-meta">
                  <p>{role.company}</p>
                  <span>{role.dates}</span>
                </div>
                <div className="role-description">
                  <h3><a href={role.href}>{role.title} <span aria-hidden="true">↗</span></a></h3>
                  <p>{role.detail}</p>
                </div>
                {"mark" in role && (
                  <div className="role-mark">
                    <Image className="role-company-logo" data-mark={role.mark} src={`/assets/affiliation-logos/${role.mark}.webp`} alt="" {...companyMarks[role.mark]} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section" id="core-comp" aria-labelledby="competencies-title">
        <div className="frame editorial">
          <div className="side-heading">
            <h2 id="competencies-title">Leadership approach</h2>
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
      <section className="section education-profile" id="education" aria-labelledby="education-title">
        <div className="frame">
          <header className="education-header">
            <h2 id="education-title">Education &amp; affiliations</h2>
          </header>
          <div className="education-degrees">
            <h3 className="kicker">Degrees</h3>
            <ol className="education-timeline">
              <li>
                <div className="credential-milestone">
                  <h4>BTech</h4>
                  <div className="credential-date"><time dateTime="2005">2005</time><CredentialIcon kind="engineering" /></div>
                </div>
                <p>Electronics and Communications Engineering</p>
                <p className="credential-school">Jawaharlal Nehru Technological University</p>
              </li>
              <li>
                <div className="credential-milestone">
                  <h4>MS</h4>
                  <div className="credential-date"><time dateTime="2007">2007</time><CredentialIcon kind="education" /></div>
                </div>
                <p>Computer Engineering</p>
                <p className="credential-school">University of Houston–Clear Lake</p>
                <Image className="credential-logo credential-logo-uhcl" src="/assets/affiliation-logos/uhcl.webp" alt="" width={317} height={72} />
              </li>
              <li className="education-mba">
                <div className="credential-milestone">
                  <h4>MBA</h4>
                  <div className="credential-date"><time dateTime="2023">2023</time><CredentialIcon kind="business" /></div>
                </div>
                <p>McCombs School of Business</p>
                <p className="credential-school">The University of Texas at Austin</p>
                <Image className="credential-logo credential-logo-mccombs" src="/assets/affiliation-logos/mccombs.webp" alt="" width={783} height={99} />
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
                    <dt>Startupbootcamp Global Accelerator</dt>
                    <dd>
                      Mentor
                      <Image className="service-company-logo" src="/assets/affiliation-logos/startupbootcamp.webp" alt="" width={360} height={112} />
                      <p className="logo-credit"><a href="https://commons.wikimedia.org/wiki/File:SBC_global_logo-trimmed_(1).png">2014 logo by Camillesbc</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · resized</p>
                    </dd>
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
