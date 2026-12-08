import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioMotion } from "../components/portfolio-motion";

export const metadata: Metadata = {
  title: "AI-DLC Operating Model | Kashif Mohammed",
  description: "Kashif Mohammed’s approach to AI-assisted testing, release approval, and rollout at intelliSPEC, with an interactive inspection example.",
  alternates: { canonical: "/operating-model/" }
};

export default function OperatingModel() {
  return (
    <main id="main" tabIndex={-1}>
      <PortfolioMotion />
      <section className="section operating-approach" id="ai-dlc" aria-labelledby="approach-title">
        <div className="frame">
          <div className="approach-feature">
            <header className="approach-intro">
              <div>
                <p className="kicker">Project Phoenix · Operating model</p>
                <h1 id="approach-title">AI-DLC operating model</h1>
              </div>
              <div className="approach-brief">
                <p className="approach-lead">What earns a wider rollout?</p>
                <p>I use AI-DLC to test changes in small releases. A named owner reviews the evidence and approves release. Field use, quality, and cost inform whether I expand, revise, or stop.</p>
                <a className="inline-link" href="/project-phoenix/#phoenix-evidence">See Phoenix milestones <span aria-hidden="true">↗</span></a>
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
          <h2 className="workflow-example">How I run a release</h2>
          <dl className="approach-steps">
            <div><dt>Set the goal</dt><dd>Name the owner and agree on how to tell whether the change works.</dd></div>
            <div><dt>Test one change at a time</dt><dd>Use AI to help build and test it. Require more checks for higher-risk releases.</dd></div>
            <div><dt>Review and roll out</dt><dd>Have the owner sign off. Start with a limited rollout when the risk warrants it.</dd></div>
          </dl>
          <div className="operating-measures">
            <h2>What I measure</h2>
            <dl>
              <div><dt>Delivery</dt><dd>Time from agreeing on a goal to passing the release checks.</dd></div>
              <div><dt>Quality</dt><dd>Defects after release, rollback rate, and the effort needed to verify changes.</dd></div>
              <div><dt>Adoption</dt><dd>Whether teams use the change in the field. For AI, check answer quality and cost as well.</dd></div>
            </dl>
          </div>
          <article className="ai-proof" aria-labelledby="ai-proof-title">
            <div>
              <p className="kicker">S&amp;P Global · AI-assisted delivery</p>
              <h2 id="ai-proof-title">AI assistance in software delivery</h2>
              <p>I introduced AI assistance into software delivery at S&amp;P Global to reduce release lead time and free up development capacity.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
