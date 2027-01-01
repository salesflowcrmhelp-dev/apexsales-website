import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { PageShell } from "@/components/site";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/pricing")({
  head: () => pageHead("/pricing", "CRM Pricing in India | SalesFlow Hub Plans from ₹499", "Compare Starter, Growth and Pro workspace pricing in rupees. See monthly and annual costs and start a 7-day free trial for your sales team.", { questions: FAQS, plans: PLANS }),
  component: PricingPage,
});

const PLANS = [
  {
    name: "Starter",
    price: "₹499",
    period: "/mo · ₹4,990/yr",
    tagline: "Up to 5 seats · 1,000 leads",
    features: [
      "Core pipeline, tasks & calendar",
      "Reports workspace & lead import",
      "Role-based team access",
      "Email support",
    ],
    cta: "Start 7-day Starter trial",
    href: "https://app.salesflowhub.cloud/signup",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "₹1,499",
    period: "/mo · ₹14,990/yr",
    tagline: "Up to 15 seats · 5,000 leads",
    features: [
      "Everything in Starter",
      "Weekly automated owner reports",
      "CSV exports & activity views",
      "Priority support",
    ],
    cta: "Start 7-day Starter trial",
    href: "https://app.salesflowhub.cloud/signup",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "₹2,999",
    period: "/mo · ₹29,990/yr",
    tagline: "Up to 30 seats · 20,000 leads",
    features: [
      "Everything in Growth",
      "AI insights & next-best actions",
      "Team leaderboards & forecasting",
      "Dedicated onboarding",
    ],
    cta: "Start 7-day Starter trial",
    href: "https://app.salesflowhub.cloud/signup",
    highlighted: false,
  },
];

const FAQS = [
  {
    q: "Is there a free trial?",
    a: "Yes. New workspaces get 7 days on Starter with up to 5 seats and 1,000 leads. No card is required. CSV exports, weekly email reports and AI tools are not included in the trial. You keep your data if you upgrade.",
  },
  {
    q: "Are these prices per seat or per workspace?",
    a: "All three plans are flat workspace prices per month: Starter ₹499 (up to 5 seats), Growth ₹1,499 (up to 15 seats), and Pro ₹2,999 (up to 30 seats).",
  },
  {
    q: "Can I pay annually?",
    a: "Yes — annual billing saves you 2 months free: ₹4,990/yr for Starter, ₹14,990/yr for Growth, and ₹29,990/yr for Pro.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "Manual payments do not renew automatically. You can use the workspace until the paid period ends unless you ask for earlier closure. Contact support about available exports or deletion.",
  },
  {
    q: "Do you charge GST?",
    a: "We currently do not charge GST on SalesFlow Hub subscriptions. You pay the listed price for your billing cycle, less any applicable discount. We do not issue GST tax invoices.",
  },
  {
    q: "Need more than 30 seats?",
    a: "Book a demo from the home page and we'll configure custom seat and lead quotas for your organisation.",
  },
];

const delayStyle = (s: number) => ({ "--anim-delay": `${s}s` }) as CSSProperties;

function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PageShell>
      <section className="py-12 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss ring-1 ring-black/5 backdrop-blur">
            Pricing
          </span>
          <h1 className="mx-auto mt-5 max-w-[22ch] font-display text-3xl leading-[1.1] text-pretty sm:text-5xl">
            Sales CRM pricing for Indian teams
          </h1>
          <span
            className="anim-bar mx-auto mt-5 block h-1.5 w-16 rounded-full bg-vivid"
            style={{ "--bar-w": "4rem", ...delayStyle(0.25) } as CSSProperties}
          />
          <p className="anim-fade mx-auto mt-5 max-w-[50ch] text-base text-moss sm:text-lg" style={delayStyle(0.35)}>
            Plans start at ₹499 per workspace per month. Try Starter free for 7 days without a card. Annual plans cost the same as 10 monthly payments.
          </p>
        </Reveal>
      </section>

      <section className="grid gap-5 pt-2 sm:grid-cols-3 sm:items-stretch">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 110} className="hover-lift h-full">
            <div
              className={`relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
                plan.highlighted
                  ? "plan-glow bg-forest text-paper ring-4 ring-vivid/15 sm:-my-2"
                  : "bg-white/60 ring-1 ring-black/5 backdrop-blur-xl"
              }`}
            >
              {plan.highlighted && (
                <span className="pill-pop absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-vivid px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-forest shadow-lg shadow-vivid/40">
                  Most popular
                </span>
              )}
              <div className="anim-fade flex items-start justify-between gap-4" style={delayStyle(0.2 + i * 0.06)}>
                <div>
                  <p className={`font-display text-lg font-bold ${plan.highlighted ? "text-paper" : "text-forest"}`}>
                    {plan.name}
                  </p>
                  <p className={`mt-1 text-xs ${plan.highlighted ? "text-paper/60" : "text-moss"}`}>{plan.tagline}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-display text-2xl leading-none font-extrabold ${
                      plan.highlighted ? "text-paper" : "text-forest"
                    }`}
                  >
                    {plan.price}
                  </p>
                  <span
                    className={`mt-1 block text-[10px] font-semibold ${
                      plan.highlighted ? "text-vivid" : "text-moss"
                    }`}
                  >
                    {plan.period || "\u00A0"}
                  </span>
                </div>
              </div>
              <ul className="mt-5 flex-1 space-y-3 text-sm">
                {plan.features.map((item, j) => (
                  <li
                    key={item}
                    className={`anim-fade flex items-center gap-3 ${plan.highlighted ? "text-paper/85" : "text-moss"}`}
                    style={delayStyle(0.3 + i * 0.06 + j * 0.07)}
                  >
                    <span
                      className={`size-1.5 shrink-0 rounded-full bg-vivid ${
                        plan.highlighted ? "shadow-[0_0_8px_rgba(50,186,255,0.9)]" : ""
                      }`}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className={`anim-pop mt-6 inline-flex w-full justify-center rounded-2xl px-4 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.highlighted
                    ? "bg-vivid text-forest shadow-[0_10px_22px_-6px_rgba(50,186,255,0.5)] hover:shadow-[0_14px_28px_-6px_rgba(50,186,255,0.65)] "
                    : "bg-white/85 text-forest ring-1 ring-black/8 hover:bg-white hover:ring-vivid/40"
                }`}
                style={delayStyle(0.55 + i * 0.06)}
              >
                {plan.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mt-8 rounded-[min(1.2vw,18px)] bg-white/55 p-6 text-center ring-1 ring-black/5 backdrop-blur-lg">
        <Reveal>
          <p className="text-sm text-moss">
            Want the full feature & quota breakdown?{" "}
            <Link
              to="/packages"
              className="font-semibold text-forest underline decoration-vivid underline-offset-2 transition-colors hover:text-vivid"
            >
              Compare packages & features →
            </Link>
          </p>
        </Reveal>
      </section>

      <section id="choose-plan" aria-labelledby="plan-choice" className="mt-10 scroll-mt-24 rounded-3xl bg-white/70 p-6 ring-1 ring-black/5 sm:p-9">
        <h2 id="plan-choice" className="font-display text-2xl text-forest">Which CRM plan fits my team?</h2>
        <p className="mt-3 max-w-3xl text-moss">Check both your seat count and your lead volume. Then check which features you need. Here are three examples.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            ["4 reps, 800 leads", "Starter", "For ₹499 a month, four reps and their manager can share five seats and track up to 1,000 leads."],
            ["8 users, 3,000 leads", "Growth", "Growth covers up to 15 seats and 5,000 leads for ₹1,499 a month. It also includes CSV exports and weekly owner reports."],
            ["12 users, 8,000 leads", "Pro", "This team fits the Growth seat limit but exceeds its lead limit. Pro covers up to 20,000 leads and 30 seats for ₹2,999 a month."],
          ].map(([example, plan, reason]) => <div key={plan}>
            <h3 className="font-display text-lg text-forest">{example}</h3>
            <p className="mt-1 text-sm font-semibold text-moss">{plan}</p>
            <p className="mt-2 text-sm leading-relaxed text-forest">{reason}</p>
          </div>)}
        </div>
        <Link to="/packages" className="mt-6 inline-block font-semibold underline underline-offset-4">See all plan limits and features</Link>
        <a className="mt-4 block font-semibold underline underline-offset-4" href="/crm-cost-calculator">Calculate monthly and annual CRM costs</a>
      </section>

      <section id="faq" className="py-12">
        <Reveal>
          <h2 className="font-display text-2xl text-pretty sm:text-3xl">Frequently asked questions</h2>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <Reveal key={f.q} delay={i * 80} className="h-full">
                <div className="h-full rounded-2xl bg-white/55 ring-1 ring-black/5 backdrop-blur-lg transition-colors hover:bg-white/75">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="font-display text-base font-semibold text-forest sm:text-lg">{f.q}</span>
                    <svg
                      className={`size-4 shrink-0 text-vivid transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden px-5 pb-5 text-sm leading-relaxed text-moss sm:px-6 sm:pb-6">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
