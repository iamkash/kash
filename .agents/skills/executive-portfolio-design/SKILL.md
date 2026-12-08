---
name: executive-portfolio-design
description: Design, implement, or review the iamkash executive portfolio. Use for presidential positioning, transformation case studies, AI-enabled transformation storytelling, GSAP and parallax, or generated portfolio media and technology-driven 3D.
---

# Executive portfolio design

Read [design.md](../../../design.md) and inspect the relevant route, assets, and working-tree edits. Prefer the Next.js App Router implementation in `app/` for portfolio updates.

## Editorial direction

- Start with the research decisions and page-by-page hierarchy in the design brief. Compose an identity-led cover and an editorial work index. Place commercial evidence beside the decisions it supports.

- Lead with Kashif Mohammed’s verified role as President of intelliSPEC. Show the prior S&P Global upstream energy P&L scope and timeframe. Keep nonpublic metrics and résumé PDFs out of the public export.
- Build each transformation story around the initial operating problem, the decision Kash led, and the reported result. Use visual comparisons, editorial images, and a direct source link near the relevant metric.
- Present Kash’s proprietary AI-enabled transformation operating model and describe the Phoenix implementation in business terms. Use internal AI-DLC records to substantiate the workflow. Identify the process baseline, what AI assists with, who approves each handoff, and how results inform the next investment. Attribute publicly cleared AI-assisted delivery outcomes to the earlier S&P Global initiative.

## Motion and media

- Use GSAP ScrollTrigger for restrained parallax, process transitions, and meaningful reveals. Animate diagrams as their argument unfolds. Preserve native scrolling, ensure content remains readable without JavaScript, and revert effects through `gsap.matchMedia()` for reduced motion.
- Generate editorial images for specific stories using the available image generation tool. Label illustrative scenes and avoid implying that generated imagery depicts a real client, facility, result, or event. Derive responsive WebP assets and reuse the supplied portrait for identity.
- Use Grok Imagine for generated portfolio video when the provider is available. Start with an approved storyboard or generated reference still. Keep clips short, frame a single process or industry scene, and omit fake branding and claims. For the AI-enabled transformation case, use the workflow still as a shot reference and ask for a slow camera move across the intake, brass approval gate, and release module. Keep the stage names and metrics in HTML. Publish the chosen clip with an optimized poster and playback controls. Use the project’s static image when the provider is unavailable or the visitor prefers reduced motion. [Grok Imagine video documentation](https://docs.x.ai/developers/models/grok-imagine-video)
- Model 3D around an actual business or technical concept from the story. For the transformation operating model, the illustrative industrial pump cutaway shows inspection evidence, AI-assisted analysis, and a human maintenance decision. Use Blender source and a compact GLB, render with Three.js only when in view, and keep a matching poster and accessible HTML explanation. Dispose of GPU resources on teardown.

## Verification

Build the static export and check the opening, case stories, links, mobile layout, motion, keyboard navigation, and reduced-motion and WebGL fallbacks. Verify that illustrations and quantitative claims carry the correct labels and attribution.
