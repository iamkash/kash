# Kashif Mohammed executive portfolio design

## Positioning

The homepage should read like a president’s briefing on how he grows and transforms businesses. Within the first screen, a board member, investor, customer, or journalist should find Kashif Mohammed’s name, his current role as **President of intelliSPEC**, and the scale of his prior **$500M P&L responsibility at S&P Global Commodity Insights, 2023–2025**. The portrait, role, and financial scope form one composition. Follow that opening with the decisions he led and the outcomes each source supports.

The editorial themes are AI-enabled transformation, GSD through accountable execution, growth mindset through coaching, business transformation, and corporate strategy. Use financial stewardship, profitable SaaS growth, and board engagement as evidence of how Kash applies those priorities. Use the company announcement for the current appointment, the executive résumé for historical business results, and the Phoenix delivery records for the scope and status of its operating change.

## What the research changes

| Reference | Application to this portfolio |
| --- | --- |
| [Microsoft’s Satya Nadella profile](https://news.microsoft.com/source/exec/satya-nadella/) | Put the verified current title directly under the name. Write the biography around a few consequential business transitions, then cover earlier roles and education. |
| [McKinsey’s research on CEO practices](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-mindsets-and-practices-of-excellent-ceos) and [Spencer Stuart’s CEO succession research](https://www.spencerstuart.com/research-and-insight/leadership-for-a-complex-world-planning-for-the-ceo-of-the-future) | Show how Kash set direction, allocated capital, aligned teams, and engaged stakeholders. Attach each capability to a specific decision and its evidence. |
| [Bessemer’s cloud company benchmarks](https://www.bvp.com/atlas/scaling-to-100-million) | Make ARR, retention, gross margin, and investment efficiency legible in context. Keep the company, metric definition, period where documented, and source beside the figure. |
| [Prosci’s ADKAR model](https://www.prosci.com/methodology/adkar) | Explain what people had to do differently, how leadership supported the change, and what would demonstrate adoption. |
| [Dennis Snellenberg’s portfolio](https://dennissnellenberg.com/) | Use an identity-led opening and a short, browsable index of featured work. Give each major story one dominant visual. |
| [Julie Zhuo’s writing and talks](https://www.juliezhuo.com/) | Curate an interview and a few distinct points of view. Keep each entry’s publisher and subject visible while scanning. |

## Art direction

Use the supplied portrait as the opening image. Compose it edge to edge with a controlled falloff into midnight navy behind the type. Give the name generous scale, the current title immediate prominence, and the $500M P&L one brass typographic focal point with source context beside it. On mobile, keep the title and P&L together near the top and crop the portrait independently. Give the first screen one main action, **Explore commercial results**, and a secondary biography link.

Alternate the dark cover, warm editorial pages, and full-width story photography. Use Instrument Serif for display type and Inter for evidence, controls, and body text. Use a restrained palette of midnight navy `#0A111D`, warm ivory `#F5F1E8`, slate `#172537`, and brushed brass `#C8A96B`. Use deep bronze `#73562B` on ivory. Give comparison figures tabular numerals where alignment matters. Use rules, margin, and type scale to distinguish sections. Use photographs and diagrams at the scale needed to explain their subject.

## Homepage and biography

| Section | Composition and content |
| --- | --- |
| Cover | Current presidency, portrait, business thesis, and historical P&L scope. Support the $500M figure with the S&P Global role, dates, and a résumé link. |
| Commercial transformations | Pair S&P Global platform consolidation with the investment story and its reported revenue, cost, margin, and payback results. Present ABS Group’s subscription transformation with ARR, retention, and margin in the same company context. Attribute the earlier S&P Global AI-assisted delivery results to that initiative and its résumé source. |
| Project Phoenix | Explain the expansion from inspection workflows into enterprise asset management. Show the asset foundation, responsible AI investment, and accountable delivery across the program. Use the platform roadmap, Asset Graph and intelliDOCS architecture, Spectra spend and quality design, and Phoenix delivery records. Describe implementation, approved design, and rollout at the level each source supports. |
| AI-enabled transformation | Present Kash’s proprietary operating model through three public stages: define the business outcome, deliver in verifiable increments, and approve, release, and measure. Show AI-assisted preparation, delivery, and testing, with human approval and ownership explicit. Support the model with internal Phoenix records. Use a short operating scorecard covering lead time, quality, and adoption. |
| Executive leadership | Make corporate strategy, business transformation, AI, GSD, and growth mindset visible as distinct leadership priorities. Show board engagement as part of the executive record. Link each row to a case or source. Put technical credentials in a secondary disclosure and keep the career chronology easy to reach. |
| Perspectives | Give the Energy Year interview the dominant image and headline. Follow with two authored pieces on rollout and AI governance, each with a distinct takeaway. |
| Contact | Give email first priority, with LinkedIn and scheduling close by. Use the same footer on both routes. |
| Biography | Open with the same portrait treatment and a short third-person executive summary. Use a readable article column, a chapter index, and career sections organized by business mandate and contribution. Keep education, service, and the résumé available here. |

## Interaction and production

- Use GSAP ScrollTrigger for restrained parallax inside image frames and a reveal that explains the legacy-to-subscription consolidation visual. Add deliberate focus and hover feedback to links. Keep native scrolling and direct anchor navigation.
- Use the Blender and Three.js scene to explain the operating model. Use an illustrative industrial pump cutaway to show inspection evidence, AI-assisted analysis, and human decision-making. Reveal the impeller and shaft during analysis, then reassemble the pump and highlight the maintenance decision. Keep stage labels and explanations in HTML. Load the renderer when the scene is in view and provide the matching poster for reduced motion, unavailable WebGL, or a failed load. [W3C guidance on interaction animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- Use the supplied portrait for identity. Use generated imagery for illustrative industrial scenes with an on-page label. If short Grok-generated video is used, pair it with a poster and playback controls and keep it outside the opening’s critical loading path.
- Preserve static export, existing deep links, and search metadata. Use descriptive titles, headings, and link text, consistent Person profile data, and readable HTML for every important claim. [Google Search SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Target good Core Web Vitals at the 75th percentile once field data is available: LCP at or below 2.5 seconds, INP at or below 200 ms, and CLS at or below 0.1. Use local measurements to catch regressions before release. [Web Vitals](https://web.dev/articles/vitals)

## Review before release

Review the first screen, Phoenix evidence, biography, and contact at 320, 390, 768, and 1440 pixels. Check that the title and P&L scope are visible together, headings and dates stay readable, and sticky navigation clears deep-link targets. Verify keyboard access, focus visibility, contrast, reduced motion, and the no-WebGL and no-JavaScript paths. Check the résumé and contact links and verify that every quantitative result retains its source and scope.

## Search and answer discovery

Use the homepage for the current executive mandate and the biography for the sourced career history. Keep both pages’ names, roles, and dates consistent with their shared Person identifier. Put direct definitions of Project Phoenix and the AI-enabled operating model in readable HTML, with links to supporting evidence. Use distinct titles, descriptions, and canonical URLs, and keep the sitemap limited to canonical routes. [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google ProfilePage documentation](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

Keep eligibility for search crawling explicit. After publication, use Search Console to verify the indexed canonical URLs and Bing Webmaster Tools to measure AI citation activity. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) · [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
