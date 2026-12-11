import { HomePage } from "../features/home/HomePage";

export function meta() {
  const name = "THU AT DESIGN";
  const url = "https://www.thuatdesign.ca/";
  const title = "THU AT DESIGN — Interior Design";
  const description = "Meet interior designer Thu Watson and explore THU AT DESIGN’s ventures in home staging, furniture, art, and interiors, along with press and publications.";
  const image = new URL("/images/home/hero-image.jpeg", url).href;
  const organization = url + "#organization";
  const person = url + "#thu-watson";

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:site_name", content: name },
    { property: "og:locale", content: "en_CA" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Warm contemporary interior with sculptural furniture" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: "Warm contemporary interior with sculptural furniture" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": organization, name, url, description },
          { "@type": "Person", "@id": person, name: "Thu Watson", jobTitle: "Interior designer", url: url + "#about" },
          {
            "@type": "WebSite",
            "@id": url + "#website",
            name,
            url,
            inLanguage: "en-CA",
            publisher: { "@id": organization },
            about: { "@id": person },
          },
        ],
      },
    },
  ];
}

export default function Home() {
  return <HomePage />;
}
