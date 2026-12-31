import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Workspace Packages — Starter, Growth & Pro — SalesFlow Hub" },
      {
        name: "description",
        content:
          "Compare SalesFlow Hub workspace plans: Starter ₹499/mo (5 seats), Growth ₹1,499/mo (15 seats), and Pro ₹2,999/mo (30 seats). 7-day free trial.",
      },
      { property: "og:title", content: "Workspace Packages — SalesFlow Hub" },
      {
        property: "og:description",
        content:
          "Compare SalesFlow Hub workspace plans: Starter ₹499/mo, Growth ₹1,499/mo, and Pro ₹2,999/mo with a 7-day free trial.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/packages" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/packages" }],
  }),
  component: PackagesPage,
});

const PACKAGES = [
  {
    name: "Starter",
    price: 499,
    annual: "₹4,990/yr",
    seats: 5,
    leads: "1,000 leads",
    tagline: "First CRM for small teams",
    highlight: false,
    bullets: [
      "Reports & tasks workspace",
      "Calendar follow-up views",
      "Spreadsheet lead import",
    ],
  },
  {
    name: "Growth",
    price: 1499,
    annual: "₹14,990/yr",
    seats: 15,
    leads: "5,000 leads",
    tagline: "Most teams start here",
    highlight: true,
    bullets: [
      "Everything in Starter",
      "Weekly automated owner reports",
      "CSV pipeline & lead export",
    ],
  },
  {
    name: "Pro",
    price: 2999,
    annual: "₹29,990/yr",
    seats: 30,
    leads: "20,000 leads",
    tagline: "Full AI & scaling visibility",
    highlight: false,
    bullets: [
      "Everything in Growth",
      "AI Assistant & next-best actions",
      "Priority onboarding & support",
    ],
  },
];

const INCLUDED = [
  {
    title: "Pipeline kanban & table views",
    desc: "Every deal as a card or spreadsheet row — stages clear at a glance, drag between stages, manager sees the whole team's pipeline in real time.",
  },
  {
    title: "AI next-best-action (Pro)",
    desc: "For each deal, AI suggests the smartest next step — follow-up call, send a proposal, or nurture — based on stage, idle days and last activity.",
  },
  {
    title: "Forecasting & deal health",
    desc: "Stage-wise probabilities plus deal health turn the pipeline into a rupee forecast. By mid-month you know where the quarter is heading.",
  },
  {
    title: "Activity, tasks & calendar tracking",
    desc: "Every call, meeting, follow-up and note logged against the deal. Nothing slips through the cracks.",
  },
  {
    title: "Field updates in 30 seconds",
    desc: "Reps update stages and notes from their phone browser — fast, mobile-friendly, built for teams on the road.",
  },
  {
    title: "Manager & owner hierarchy",
    desc: "Role-based visibility across Sales Reps, Team Leaders, Sales Heads, and Company Owners — everyone sees what they should.",
  },
  {
    title: "Weekly owner email reports (Growth & Pro)",
    desc: "Automated weekly CRM snapshot sent to company owners every Monday morning in IST — pipeline totals, calls logged, and due follow-ups.",
  },
  {
    title: "Sales targets & leaderboard",
    desc: "Track team progress live from real deals without Friday spreadsheet updates.",
  },
  {
    title: "Easy switch from spreadsheets",
    desc: "Import your spreadsheet and go live the same day — no external consultants needed.",
  },
  {
    title: "Role security & audit trail",
    desc: "Invite team members with expiring email links, tenant isolation, and clean data exports anytime.",
  },
];

function inr(n: number) {
  return n.toLocaleString("en-IN");
}

function PackagesPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="py-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss ring-1 ring-black/5 backdrop-blur">
            Workspace plans
          </span>
          <h1 className="mx-auto mt-5 max-w-[22ch] font-display text-3xl leading-[1.1] text-pretty sm:text-5xl">
            Flat workspace pricing from ₹499/mo.
          </h1>
          <p className="mx-auto mt-5 max-w-[50ch] text-base text-moss sm:text-lg">
            No per-seat multiplier surprises. Pick the workspace tier that fits your team — start
            with a 7-day free trial, or save two months with annual billing. We currently do not charge GST.
          </p>
        </section>
      </Reveal>

      <section className="grid gap-4 sm:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.name} delay={i * 100} className="hover-lift">
            <div
              className={`rounded-[min(1.2vw,18px)] p-6 backdrop-blur-xl ${
                p.highlight
                  ? "relative bg-white/70 ring-1 ring-vivid/40"
                  : "bg-white/55 ring-1 ring-black/5"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-6 rounded-full bg-vivid px-3 py-0.5 text-xs font-semibold text-forest">
                  Most popular
                </span>
              )}
              <p className="font-display text-lg">{p.name}</p>
              <p className="mt-1 text-xs text-moss">{p.tagline}</p>
              <p className="mt-4 font-display text-3xl leading-none">
                ₹{inr(p.price)}
                <span className="text-base text-moss">/mo</span>
              </p>
              <p className="mt-1 text-sm text-moss">
                Up to {p.seats} seats · {p.leads} · {p.annual}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-moss">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-vivid" />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href="https://app.salesflowhub.cloud/signup"
                className={`mt-5 inline-flex w-full justify-center rounded-full px-4 py-2 text-sm ring-1 ${
                  p.highlight
                    ? "bg-vivid font-semibold text-forest ring-vivid"
                    : "bg-white/80 font-medium text-forest ring-black/5"
                }`}
              >
                Start 7-day trial
              </a>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="rounded-[min(1.2vw,18px)] bg-white/55 p-8 ring-1 ring-black/5 backdrop-blur-lg sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
            What's included
          </p>
          <h2 className="mt-2 font-display text-2xl text-pretty sm:text-3xl">
            Built for Indian sales workflows
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {INCLUDED.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="h-full rounded-[min(1.2vw,18px)] bg-white/70 p-5 ring-1 ring-black/5 transition-colors hover:bg-white">
                  <h3 className="font-display text-lg">{f.title}</h3>
                  <p className="mt-2 text-sm text-moss">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-moss">
            Need more than 30 seats or 20,000 leads?{" "}
            <Link to="/" hash="demo" className="font-semibold text-forest underline decoration-vivid underline-offset-2">
              Book a demo
            </Link>{" "}
            and we'll tailor a custom workspace plan.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="rounded-[min(1.2vw,18px)] bg-forest p-10 text-center text-white shadow-2xl">
          <h2 className="font-display text-2xl text-pretty sm:text-3xl">
            See it before you decide — 15 minute demo
          </h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-sm text-white/80 sm:text-base">
            A live walkthrough tailored to your team size and pipeline. 7-day free trial, no credit
            card required.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/#demo"
              className="inline-flex items-center rounded-full bg-vivid px-6 py-3 text-sm font-semibold text-forest transition hover:brightness-105"
            >
              Request a demo
            </a>
            <Link
              to="/pricing"
              className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white/15"
            >
              Compare all plans
            </Link>
          </div>
        </section>
      </Reveal>
    </PageShell>
  );
}
