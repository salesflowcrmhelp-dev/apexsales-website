import { pageHead } from "@/lib/page-head";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { PageShell } from "@/components/site";

export const Route = createFileRoute("/compare")({
  head: () => pageHead("/compare", "Spreadsheet vs Per-User CRM vs SalesFlow Hub | India", "Compare a shared spreadsheet, per-user CRM pricing and SalesFlow Hub workspace plans. See costs for five, six and ten users and try a free calculator."),
  component: ComparePage,
});

const options = [
  ["Shared spreadsheet","When one person can review every open row, start with a shared sheet. Assign an owner, a stage and a next date. Check who can edit or export the file.","If you already have a spreadsheet tool, a template may add no software cost. Include the time spent merging copies and checking missed calls.","/lead-tracker-template","Download the lead tracker"],
  ["Per-user CRM","Consider this model when you need only a few seats or a specific integration. Ask whether read-only managers need paid access and which tier includes the integration.","Multiply the quoted rate by paid seats. Check minimum seats, annual commitments, export limits and any setup fees.","/crm-cost-calculator","Try your own quote"],
  ["SalesFlow Hub","Choose a workspace plan when a team shares a pipeline and wants assigned follow-ups, stage tracking and reports. Check both the user and lead caps.","Starter includes five seats and 1,000 leads for ₹499 per month. Growth includes 15 seats and 5,000 leads for ₹1,499. Pro includes 30 seats and 20,000 leads for ₹2,999.","/pricing","Review plans and limits"],
];
function ComparePage(){
 return (<PageShell>
   <section className="mx-auto max-w-3xl pt-14 pb-10 text-center">
    <span className="eyebrow">Buyer’s guide · 1 January 2027</span>
    <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Which CRM pricing model fits your team?</h1>
    <p className="mt-5 text-lg leading-8 text-moss">Compare a shared spreadsheet, a per-user subscription and a SalesFlow Hub workspace. Start with the people who need access and the number of leads they manage.</p>
   </section>
   <section className="grid gap-5 md:grid-cols-3">{options.map(([title,fit,cost,href,label])=>
     <article key={title} className="card-solid flex flex-col rounded-3xl p-6">
       <h2 className="font-display text-2xl">{title}</h2>
       <p className="mt-4 leading-7">{fit}</p><p className="my-5 text-sm leading-6 text-moss">{cost}</p>
       <a href={href} className="mt-auto font-semibold underline underline-offset-4">{label}</a>
     </article>)}</section>
   <section className="mx-auto max-w-4xl py-14">
     <h2 className="font-display text-3xl">What changes when you add one more rep?</h2>
     <p className="my-5 leading-7">Suppose you have 800 leads and a quote of ₹200 per user per month. This is an illustrative rate. The table compares monthly subscription costs before add-ons and taxes, assuming the same required features are available.</p>
     <div className="overflow-x-auto rounded-2xl bg-white/75">
      <table className="w-full text-left text-sm"><caption className="sr-only">Monthly cost for 800 leads in Indian rupees</caption>
       <thead className="bg-forest text-paper"><tr>{["Users","Per user at ₹200","SalesFlow Hub"].map(h=><th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead>
       <tbody>{[["5","₹1,000","₹499 · Starter"],["6","₹1,200","₹1,499 · Growth"],["10","₹2,000","₹1,499 · Growth"]].map(([n,q,s])=><tr key={n} className="border-b border-black/10"><th scope="row" className="p-3">{n}</th><td className="p-3">{q}</td><td className="p-3">{s}</td></tr>)}</tbody>
      </table>
     </div>
     <p className="mt-5 leading-7">At six users, the per-user quote costs ₹299 less each month because the sixth seat moves the workspace to Growth. At ten users, Growth costs ₹501 less. If you need weekly reports or CSV export, compare Growth even for five users.</p>
     <h2 className="mt-10 font-display text-2xl">Run the same test in each tool</h2>
     <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7"><li>Import ten sample leads. Check duplicate handling and who owns each record.</li><li>Move one deal to proposal, add a call note and schedule a reminder. Ask a second rep to find the next action.</li><li>Check whether the manager can review overdue calls and export the required fields on the quoted plan.</li></ol>
     <p className="mt-5 text-sm text-moss">Published by SalesFlow Hub. The 7-day trial uses Starter limits. A larger team can book a demo to review higher-tier workflows.</p>
   </section>
      <section className="pb-20">
        <Reveal>
          <div className="rounded-3xl bg-forest p-10 text-center shadow-2xl shadow-forest/30 sm:p-14">
            <h2 className="font-display text-3xl font-extrabold text-paper sm:text-4xl">
              See it next to your own pipeline
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-paper/80">
              Book a 20-minute demo and we'll map your current spreadsheet or
              CRM onto SalesFlow Hub live — you judge the difference.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/"
                hash="demo"
                className="btn-shine inline-flex items-center rounded-full bg-vivid px-7 py-3 text-sm font-semibold text-forest shadow-lg shadow-vivid/30 transition-transform hover:scale-[1.03]"
              >
                Book a demo
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center rounded-full bg-paper/10 px-7 py-3 text-sm font-semibold text-paper ring-1 ring-paper/25 transition-colors hover:bg-paper/15"
              >
                See pricing
              </Link>
            </div>
            <p className="mt-5 text-xs text-paper/60">
              7-day free trial · No credit card required
            </p>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
