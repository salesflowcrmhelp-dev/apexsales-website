import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "CRM Use Cases — SalesFlow Hub" },
      {
        name: "description",
        content:
          "Explore example sales workflows for software, logistics and real estate teams using leads, quotations and follow-ups.",
      },
      { property: "og:title", content: "CRM Use Cases — SalesFlow Hub" },
      {
        property: "og:description",
        content:
          "Explore example sales workflows for software, logistics and real estate teams using leads, quotations and follow-ups.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/customers" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/customers" }],
  }),
  component: CustomersPage,
});

const STORIES = [
  {
    title: "Turn a demo into a decision",
    industry: "B2B software",
    example: "A buyer wants a demo before choosing a plan. Add the enquiry, assign a rep and schedule the walkthrough. After the call, save the buyer’s objections alongside the lead.",
    action: "Send a quotation and agree on a review date.",
  },
  {
    title: "Follow up on a freight quote",
    industry: "Logistics",
    example: "A new enquiry comes in for a regular Ahmedabad–Mumbai shipment. Record the route, expected volume and pickup schedule. Keep the quotation and call notes together.",
    action: "Call before the next dispatch window.",
  },
  {
    title: "Plan the next site visit",
    industry: "Real estate",
    example: "A family shortlists two properties. Log their budget and preferred locations, schedule the visit and add feedback before moving the lead to the next stage.",
    action: "Confirm the second visit with the assigned rep.",
  },
];

function CustomersPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="py-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss ring-1 ring-black/5 backdrop-blur">
            Example workflows
          </span>
          <h1 className="mt-5 max-w-[20ch] font-display text-3xl leading-[1.1] text-pretty sm:text-5xl">
            What happens after a new enquiry?
          </h1>
          <p className="mt-5 max-w-[52ch] text-base text-moss sm:text-lg">
            Three examples of how a team can move a lead from first contact to a clear next step.
          </p>
        </section>
      </Reveal>

      <section className="grid gap-4 pb-12 lg:grid-cols-3">
        {STORIES.map((s, i) => (
          <Reveal key={s.title} delay={i * 100} className="hover-lift">
            <div className="h-full rounded-[min(1.2vw,18px)] bg-white/55 p-6 ring-1 ring-black/5 backdrop-blur-lg transition-colors hover:bg-white/75">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-moss">{s.industry}</p>
              <h2 className="mt-1 font-display text-xl">{s.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-forest/90">{s.example}</p>
              <p className="mt-5 rounded-xl bg-vivid/15 p-4 text-sm font-semibold text-forest">
                {s.action}
              </p>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="pb-12">
          <div className="rounded-[min(1.4vw,20px)] bg-white/60 p-8 text-center ring-1 ring-black/5 backdrop-blur-xl sm:p-10">
            <h2 className="font-display text-2xl text-pretty sm:text-3xl">Try a workflow with your own leads</h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-sm text-moss">
              Start a 7-day free trial with your team today, or book a demo to see SalesFlow Hub on your own data.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://app.salesflowhub.cloud/signup"
                className="inline-flex items-center rounded-full bg-vivid px-6 py-3 text-sm font-semibold text-forest ring-1 ring-vivid transition-transform hover:scale-[1.02]"
              >
                Start 7-Day Free Trial
              </a>
              <Link
                to="/product"
                className="inline-flex items-center rounded-full bg-white/70 px-6 py-3 text-sm font-medium text-forest ring-1 ring-black/5 backdrop-blur transition-colors hover:bg-white/90"
              >
                Explore the product
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </PageShell>
  );
}
