# Kashif Mohammed executive portfolio design

## Positioning

The homepage should read like a president’s briefing on how he grows and transforms businesses. Within the first screen, a board member, investor, customer, or journalist should find Kashif Mohammed’s name, his current role as **President of intelliSPEC**, and his prior **upstream energy P&L responsibility at S&P Global Commodity Insights, 2023–2025**. The portrait, role, and financial scope form one composition. Keep exact nonpublic financial and operating figures and résumé PDFs out of the public export. Lead each case with what the business gained, then explain the decision and its context.

The editorial themes are AI-enabled transformation, GSD through accountable execution, growth mindset through coaching, business transformation, and corporate strategy. Use financial stewardship, profitable SaaS growth, and board engagement as evidence of how Kash applies those priorities. Use the company announcement for the current appointment, publicly cleared information for historical business results, and the Phoenix delivery records for the scope and status of its operating change.

## What the research changes

| Reference | Application to this portfolio |
| --- | --- |
| [Siegel+Gale’s simplicity philosophy](https://www.siegelgale.com/in-search-of-simplicity-act-i/) and [plain-language guide](https://www.siegelgale.com/say-it-simpler/) | Lead with the current role and strongest evidence. Give biography, results, and interviews direct paths. Describe decisions in concrete terms and remove repeated claims. |
| [ServiceNow’s Bill McDermott profile](https://www.servicenow.com/company/leadership/bill-mcdermott.html) | Follow the current title with quantified commercial outcomes. Keep each result tied to the relevant employer. |
| [Autodesk’s Andrew Anagnost profile](https://www.autodesk.com/company/newsroom/corporate-info/executive-bios/andrew-anagnost) | Explain the subscription business decision and the value created. Put operating results before a list of roles. |
| [Microsoft’s Satya Nadella profile](https://news.microsoft.com/source/exec/satya-nadella/) | Put the verified current title directly under the name. Write the biography around a few consequential business transitions, then cover earlier roles and education. |
| [McKinsey’s research on CEO practices](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-mindsets-and-practices-of-excellent-ceos) and [Spencer Stuart’s CEO succession research](https://www.spencerstuart.com/research-and-insight/leadership-for-a-complex-world-planning-for-the-ceo-of-the-future) | Show how Kash set direction, allocated capital, aligned teams, and engaged stakeholders. Attach each capability to a specific decision and its evidence. |
| [Bessemer’s cloud company benchmarks](https://www.bvp.com/atlas/scaling-to-100-million) | Make ARR, retention, gross margin, and investment efficiency legible in context. Keep the company, metric definition, period where documented, and source beside the figure. |
| [Prosci’s ADKAR model](https://www.prosci.com/methodology/adkar) | Explain what people had to do differently, how leadership supported the change, and what would demonstrate adoption. |
| [Dennis Snellenberg’s portfolio](https://dennissnellenberg.com/) | Use an identity-led opening and a short, browsable index of featured work. Give each major story one dominant visual. |
| [Julie Zhuo’s writing and talks](https://www.juliezhuo.com/) | Curate an interview and a few distinct points of view. Keep each entry’s publisher and subject visible while scanning. |

## Art direction

Present the site as an editorial profile of an industrial software President. The first screen gives readers the name, role, current mandate, and an executive summary link. Keep prior P&L scope inside the cover. Follow it with a compact Project Phoenix feature pairing one business decision with one illustrative image. Place the commercial results together below it. Keep the homepage still. Place delivery evidence on the Phoenix page and the interactive operating model on its own route.

### Typography

Use the bundled Inter variable font for the public website and its print summary. Use system-ui and sans-serif as load fallbacks. Build distinction with size, weight, spacing, and the contrast between the dark cover and warm reading surfaces.

| Role | Inter treatment |
| --- | --- |
| Homepage name | 660 weight, close tracking, and a two-line composition that leaves the portrait clear. Use the largest type on this element. |
| Biography and executive summary names | Around 650 weight. Fit the name to the available column and use a separate print scale for the one-page summary. |
| Feature display | Around 650 weight. Scale long headings to fit roughly three lines on narrow phones and use natural phrase breaks. |
| Section headings | Around 650 weight. Keep the size below the cover name and lead feature. |
| Body and introductions | 400–500 weight, usually 16–18 px for prose and 18–22 px for short introductions. Keep paragraphs near 45–65 characters per line with line height around 1.55–1.7. |
| Labels, controls, dates, and sources | 400–700 weight according to emphasis. Use sentence case for controls and sources, with tracked uppercase reserved for short company or role labels. |

The review found inconsistent font families across the homepage, biography, and executive summary and a five-line Phoenix heading at 320 px. The single-family system uses smaller display type for longer headings and a calmer reading rhythm between sections.

### Color and spacing

| Role | Color and use |
| --- | --- |
| Warm paper | `#FAF8F4` for reading surfaces and text on dark fields |
| Stone | `#F0EBE3` for the biography masthead, leadership section, executive-summary surround, and evidence panels |
| Ink | `#182428` for primary text on light surfaces |
| Deep navy | `#101C23` for the portrait cover, contact area, and media surfaces |
| Raised navy | `#1A2B35` for selected stages and controls inside the dark 3D viewer |
| Secondary text | `#4C5657` on light surfaces and `#D8E0E3` on dark surfaces |
| Burnt copper | `#83422E` for links, labels, and focus on light surfaces |
| Soft copper | `#EFB699` for accents and focus within dark surfaces |
| Neutral divider | `#D8D0C4` for rules and light structural separation |

Use a common responsive gutter and four spacing roles in `app/portfolio.css`: section, chapter, panel, and row. Keep article prose near 68 characters per line. Let portraits, case images, and media use the wider frame where that helps the reader. Keep the executive summary on a compact paper surface, with the portrait beside the name and full-width supporting text on phones. Its print layout uses the page as the paper surface.

Use a navy primary action on light surfaces and a paper action on the dark cover. Give links a visible underline or another noncolor cue. Thin dividers provide structure; pair status indicators with text.

Measured contrast is **7.11:1** for burnt copper on paper, **6.36:1** for burnt copper on stone, and **9.75:1** for soft copper on navy. Check rendered text where imagery or gradients are involved. Use at least **4.5:1** for normal text and **3:1** for large text. [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Homepage and biography

| Section | Composition and content |
| --- | --- |
| Cover | Current presidency, portrait, and historical P&L scope with the S&P Global role and dates. |
| Leadership approach | Summarize how Kash judges product investments. Link to the biography, career record, and education. |
| Commercial transformations | Pair S&P Global platform consolidation with the investment story and its qualitative revenue and cost outcomes. Describe ABS Group’s shift to subscriptions and attribute the earlier AI-assisted delivery outcomes to S&P Global. |
| Project Phoenix | Lead with what teams built or approved and its rollout status. Then explain the expansion into enterprise asset management and the operating model. Use the platform roadmap, Asset Graph and intelliDOCS architecture, Spectra spend and quality design, and Phoenix delivery records. Describe implementation, approved design, and rollout at the level each source supports. |
| AI-enabled transformation | Present Kash’s proprietary operating model through three public stages: define the business outcome, deliver in verifiable increments, and approve, release, and measure. Show AI-assisted preparation, delivery, and testing, with human approval and ownership explicit. Support the model with internal Phoenix records. Use a short operating scorecard covering lead time, quality, and adoption. |
| Executive leadership | Show P&L, commercial transformation, AI oversight, execution, and leadership development through distinct decisions. Include board engagement where a source supports the claim. Link each row to a case or source. Put technical credentials in a secondary disclosure and keep the career chronology easy to reach. |
| Perspectives | Lead with the featured interview and its practical takeaway. Play the video and excerpts on their dedicated page. |
| Contact | Give email first priority, with LinkedIn and scheduling close by. Use the same footer on both routes. |
| Biography | Open with the same portrait treatment and a short third-person executive summary. Use a readable article column, a chapter index, and career sections organized by business mandate and contribution. Keep education and service available here. |

## Interaction and production

- Use GSAP ScrollTrigger for restrained parallax inside image frames and a reveal that explains the legacy-to-subscription consolidation visual. Add deliberate focus and hover feedback to links. Keep native scrolling and direct anchor navigation.
- Use the Blender and Three.js scene to explain the operating model. Use an illustrative industrial pump cutaway to show inspection evidence, AI-assisted analysis, and human decision-making. Reveal the impeller and shaft during analysis, then reassemble the pump and highlight the maintenance decision. Keep stage labels and explanations in HTML. Load the renderer when the scene is in view and provide the matching poster for reduced motion, unavailable WebGL, or a failed load. [W3C guidance on interaction animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
- Use the supplied portrait for identity. Use generated imagery for illustrative industrial scenes with an on-page label. If short Grok-generated video is used, pair it with a poster and playback controls and keep it outside the opening’s critical loading path. Grok Imagine is an option when available. [Grok Imagine video documentation](https://docs.x.ai/developers/models/grok-imagine-video)
- Preserve static export, existing deep links, and search metadata. Use descriptive titles, headings, and link text, consistent Person profile data, and readable HTML for every important claim. [Google Search SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Target good Core Web Vitals at the 75th percentile once field data is available: LCP at or below 2.5 seconds, INP at or below 200 ms, and CLS at or below 0.1. Use local measurements to catch regressions before release. [Web Vitals](https://web.dev/articles/vitals)

## Review before release

Review the first screen, Phoenix evidence, biography, and contact at 320, 390, 768, and 1440 pixels. Check that the title and P&L scope are visible together, headings and dates stay readable, and sticky navigation clears deep-link targets. Verify keyboard access, focus visibility, contrast, reduced motion, and the no-WebGL and no-JavaScript paths. Check contact links and verify that the static export excludes résumé files and nonpublic metrics.

## Search and answer discovery

Use the homepage for the current executive mandate and the biography for the sourced career history. Keep both pages’ names, roles, and dates consistent with their shared Person identifier. Put direct definitions of Project Phoenix and the AI-enabled operating model in readable HTML, with links to supporting evidence. Use distinct titles, descriptions, and canonical URLs, and keep the sitemap limited to canonical routes. [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google ProfilePage documentation](https://developers.google.com/search/docs/appearance/structured-data/profile-page)

Keep eligibility for search crawling explicit. After publication, use Search Console to verify the indexed canonical URLs and Bing Webmaster Tools to measure AI citation activity. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) · [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
