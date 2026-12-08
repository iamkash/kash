import { interview, press, profilePages, site } from "../profile";

export function StructuredProfile({ path }: { path: keyof typeof profilePages }) {
  const url = site + path;
  const personId = site + "/#kashif-mohammed";
  const { title, description } = profilePages[path];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url + "#profile",
    name: title,
    description,
    inLanguage: "en",
    url,
    mainEntity: {
      "@type": "Person",
      "@id": personId,
      name: "Kashif Mohammed",
      alternateName: ["Kash Mohammed", "Kashif I. Mohammed", "Kash"],
      image: site + "/assets/portrait-cover.webp",
      url: site + "/",
      jobTitle: "President",
      worksFor: { "@type": "Organization", name: "intelliSPEC", url: "https://intellispec.com/" },
      sameAs: ["https://www.linkedin.com/in/iamkash", "https://kashif-mohammed.medium.com/"],
      subjectOf: [
        { "@type": "NewsArticle", name: "intelliSPEC Announces Kash Mohammed as President to Lead Platform Evolution", url: press },
        { "@type": "Article", name: "Inspection to action", url: interview, publisher: { "@type": "Organization", name: "The Energy Year" } }
      ]
    }
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />;
}
