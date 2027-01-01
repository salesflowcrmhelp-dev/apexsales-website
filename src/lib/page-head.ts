const origin = "https://salesflowhub.cloud";
const image = origin + "/salesflow-social.png";
const alt = "SalesFlow Hub sales CRM for Indian teams — new enquiry, demo and follow-up";

type PageData = {
  article?: string;
  questions?: ReadonlyArray<{ q: string; a: string }>;
  plans?: ReadonlyArray<{ name: string; price: string; tagline: string }>;
  guides?: ReadonlyArray<{ id: string; title: string }>;
};

const labels: Record<string, string> = {
  "/lead-tracker-template": "Free sales lead tracker template for spreadsheets",
  "/sales-follow-up-examples": "Sales follow-up messages after a demo or quote",
  "/crm-cost-calculator": "CRM cost calculator for Indian sales teams",
  "/product": "CRM features", "/customers": "Use cases", "/pricing": "Pricing",
  "/packages": "Workspace packages", "/blog": "Sales blog", "/guides": "Sales guides",
  "/privacy": "Privacy policy", "/compare": "Compare CRM options", "/assistant": "AI sales assistant",
};

export function pageHead(path: string, title: string, description: string, data: PageData = {}) {
  const url = origin + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: data.article ? "article" : "website" },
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
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": origin + "/#org", name: "SalesFlow Hub", url: origin + "/", logo: origin + "/salesflow-hub.svg" },
          { "@type": "WebSite", "@id": origin + "/#website", name: "SalesFlow Hub", url: origin + "/", inLanguage: "en-IN", publisher: { "@id": origin + "/#org" } },
          {
            "@type": data.guides || path === "/blog" ? "CollectionPage" : "WebPage",
            "@id": url + "#page", url, name: title, description, inLanguage: "en-IN",
            isPartOf: { "@id": origin + "/#website" },
            about: { "@id": origin + "/#crm" },
            breadcrumb: labels[path] ? { "@id": url + "#breadcrumb" } : undefined,
            hasPart: data.questions?.map(({q,a}) => ({
              "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a }
            })),
            mainEntity: data.guides ? {
              "@type": "ItemList",
              itemListElement: data.guides.map((g,i) => ({
                "@type": "ListItem", position: i + 1, url: url + "#" + g.id, name: g.title
              }))
            } : undefined,
          },
          ...(data.article ? [{
            "@type": "BlogPosting", "@id": url + "#article", headline: data.article, url, description, image,
            datePublished: "2027-01-01", author: { "@id": origin + "/#org" }, publisher: { "@id": origin + "/#org" },
            mainEntityOfPage: { "@id": url + "#page" }, inLanguage: "en-IN"
          }] : []),
          ...(labels[path] ? [{
            "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
              { "@type": "ListItem", position: 2, name: labels[path], item: url },
            ]
          }] : []),
          { "@type": "SoftwareApplication", "@id": origin + "/#crm", name: "SalesFlow Hub",
            url: origin + "/", image,
            description: "Sales CRM for Indian teams to manage leads, follow-ups, sales pipelines and targets.",
            applicationCategory: "BusinessApplication", operatingSystem: "Web",
            publisher: { "@id": origin + "/#org" },
            offers: data.plans?.map(plan => ({
              "@type": "Offer", name: plan.name + " monthly workspace", description: plan.tagline,
              price: plan.price.replace(/[^0-9]/g, ""), priceCurrency: "INR", url,
            })) ?? (path === "/" ? { "@type": "Offer", name: "Starter monthly workspace", price: "499", priceCurrency: "INR", url: origin + "/pricing" } : undefined)
          },
        ],
      }).replace(/</g, "\\u003c"),
    }],
  };
}
