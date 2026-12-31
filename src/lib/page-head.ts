const origin = "https://salesflowhub.cloud";
const image = origin + "/salesflow-social.png";
const alt = "SalesFlow Hub sales CRM for Indian teams — new enquiry, demo and follow-up";

export function pageHead(path: string, title: string, description: string) {
  const url = origin + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SalesFlow Hub" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: path === "/" ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": origin + "/#org", name: "SalesFlow Hub", url, logo: origin + "/salesflow-hub.svg" },
          { "@type": "WebSite", "@id": origin + "/#website", name: "SalesFlow Hub", url, inLanguage: "en-IN", publisher: { "@id": origin + "/#org" } },
          { "@type": "SoftwareApplication", name: "SalesFlow Hub", url, description, image,
            applicationCategory: "BusinessApplication", operatingSystem: "Web",
            publisher: { "@id": origin + "/#org" },
            offers: { "@type": "Offer", name: "Starter monthly workspace", price: "499", priceCurrency: "INR", url: origin + "/pricing" } },
        ],
      }),
    }] : [],
  };
}
