export const press = "https://www.prnewswire.com/news-releases/intellispec-announces-kash-mohammed-as-president-to-lead-platform-evolution-302680722.html";
export const absConference = "https://www.abs-group.com/Brasil/Nautical-Systems-User-Conference-2021/";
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
    description: "Kashif (Kash) Mohammed is President of intelliSPEC. He previously oversaw the upstream energy P&L at S&P Global and leads Project Phoenix at intelliSPEC."
  },
  "/biography/": {
    title: "Kashif (Kash) Mohammed | Executive Biography",
    description: "Executive biography of Kashif (Kash) Mohammed, President of intelliSPEC and founder of Calonji. His career includes the upstream energy P&L at S&P Global and subscription growth at ABS Group."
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
