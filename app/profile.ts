export const resume = "/Kash.M.Resume.pdf";
export const press = "https://www.prnewswire.com/news-releases/intellispec-announces-kash-mohammed-as-president-to-lead-platform-evolution-302680722.html";
export const phoenixPath = "/project-phoenix/";
export const watchPath = "/watch/industrial-ai/";
export const podcastVideoId = "4xmJ2KfMhjM";
export const podcast = `https://www.youtube.com/watch?v=${podcastVideoId}`;
export const interview = "https://theenergyyear.com/articles/inspection-to-action/";
export const linkedinArticle = "https://www.linkedin.com/pulse/citation-trust-standard-inspection-ai-kashif-mohammed-mba-6bblc";
export const rolloutArticle = "https://alpha.intellispec.com/blog/roll-out-one-unit-first-then-the-site/";
export const site = "https://www.iamkash.info";

export const profilePages = {
  "/": {
    title: "Kashif (Kash) Mohammed | President of intelliSPEC",
    description: "Kashif (Kash) Mohammed is President of intelliSPEC. Explore his $500M upstream energy P&L responsibility at S&P Global and how he leads AI-enabled business transformation through Project Phoenix."
  },
  "/biography/": {
    title: "Kashif (Kash) Mohammed | Executive Biography",
    description: "Executive biography of Kashif (Kash) Mohammed, President of intelliSPEC and founder of Calonji. Read about his $500M upstream energy P&L at S&P Global, SaaS growth at ABS Group, and AI-enabled operating model."
  }
} as const;

export function profileMetadata(path: keyof typeof profilePages): import("next").Metadata {
  const { title, description } = profilePages[path];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Kashif Mohammed",
      type: "profile",
      firstName: "Kashif",
      lastName: "Mohammed",
      images: [{ url: "/assets/executive-profile.jpg", width: 1200, height: 630, alt: "Kashif Mohammed" }]
    },
    twitter: { card: "summary_large_image", title, description, images: ["/assets/executive-profile.jpg"] }
  };
}
