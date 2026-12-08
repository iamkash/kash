import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

await mkdir("public/assets/transformations", { recursive: true });
await Promise.all([
  "assets/portrait-cover.webp", "assets/podcast-poster.webp", "assets/industry.webp", "assets/executive-profile.jpg",
  "assets/transformations/workflow.webp", "assets/transformations/workflow.glb", "assets/transformations/maritime.webp", "assets/transformations/phoenix.webp",
  "assets/affiliation-logos", "fonts/portfolio", "Kash.M.Resume.pdf", "favicon.ico", "robots.txt", "CNAME"
].map((path) => cp(path, `public/${path}`, { recursive: true })));
const sitemap = await readFile("sitemap.xml", "utf8");
await writeFile("public/sitemap.xml", sitemap.replace("/biography.html", "/biography/"));
await writeFile("public/.nojekyll", "");
