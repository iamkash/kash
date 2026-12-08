# iamkash portfolio

This repository contains Kashif Mohammed’s executive portfolio. The Next.js App Router implementation lives in `app/`. Run `npm ci` and `npm run dev` to work on it locally. Run `npm run build` to generate the GitHub Pages-compatible export in `out/`, then preview it with `python3 -m http.server 3000 --bind 127.0.0.1 --directory out`.

The previous static HTML remains available from the repository root on port 8000. Use `npm run build:legacy` if updating its vendored GSAP or Three.js modules. The Next.js build reads the existing portrait, résumé, and 3D assets and copies the web assets it serves into `public/`.

## Design work

Read [the executive portfolio design skill](.agents/skills/executive-portfolio-design/SKILL.md) and [design.md](design.md) before changing the visual design, motion, or 3D assets. Use the design brief to make implementation decisions and review changes against its acceptance checks.

Use the current homepage, biography, and approved résumé as the content baseline. Check the working tree before editing. Preserve user edits and removed assets, public URLs and anchors, and SEO metadata unless the task calls for a change. Confirm titles, affiliations, metrics, and their scope before introducing them into public copy.

Keep deployment compatible with static hosting. Test the homepage, biography, résumé link, contact actions, small-screen navigation, keyboard focus, and the reduced-motion and WebGL fallback paths when changing the frontend. Check the existing contact submission path before making any claim that it works on static hosting.
