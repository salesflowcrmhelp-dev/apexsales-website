import { reading } from "@/lib/reading";
import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/blog")({
  head: () => pageHead("/blog", "Free Sales Templates, CRM Calculator & Guides | SalesFlow Hub", "Download a sales lead tracker, estimate CRM costs and use practical follow-up messages. Explore short guides to forecasting and pipeline reviews."),
  component: BlogPage,
});

const POSTS = [
  {
    tag: "Forecasting",
    title: "A 20-minute Friday forecast review",
    excerpt: "A ₹2 lakh proposal can look ready to close even when the buyer has yet to approve a budget. Use Friday’s review to separate progress from optimism.",
    body: [
      "First five minutes. Open the deals expected to close this month. Ask each owner for the last commitment the buyer made. “We sent a quote” is an action by your team. “The buyer booked a procurement review for Tuesday” gives you a date to check.",
      "Next ten minutes. Review the largest uncertain deals first. For each one, write down who approves the purchase, which decision is still open and when the buyer expects to make it. Move deals without a credible decision date out of the committed total.",
      "Last five minutes. Assign a follow-up to every deal that changed. Save the revised total and compare it with next Friday’s figure. When a deal slips twice, review what evidence justified the original date.",
    ],
  },
  {
    tag: "Pipeline",
    title: "Six stages a sales rep can explain",
    excerpt: "Use an observable event to decide when a lead moves. Two reps looking at the same notes should choose the same stage.",
    body: [
      "Start with New and Contacted. An enquiry begins in New. Move it to Contacted after a two-way exchange. If a call goes unanswered, log the attempt and schedule another call.",
      "Use Qualified when you know the buyer’s need, timing and decision process. Move to Proposal when the buyer has received a specific offer. Record the quote amount and the date you agreed to review it.",
      "Use Negotiation for an open question about price, scope or delivery. Close the deal with a won or lost outcome and a reason. Test these definitions against five recent leads in your next team meeting and clarify the first stage that causes disagreement.",
    ],
  },
  {
    tag: "AI",
    title: "Three checks before acting on an AI suggestion",
    excerpt: "An assistant can suggest a follow-up. The rep still needs to check the buyer’s request, the timing and the facts.",
    body: [
      "Check the latest note. If the buyer asked for an updated quote, sending a generic reminder misses the point. Use the suggestion to draft a reply that answers the actual question.",
      "Check the date. A quiet deal can be on schedule if the buyer is waiting for a board meeting. Set the follow-up for the agreed day and avoid sending an unnecessary message today.",
      "Check the numbers. Compare any proposed price, discount and delivery date with your approved quotation. Keep confidential details out of public tools and have the deal owner review the message before it goes out.",
    ],
  },
  {
    tag: "Activity",
    title: "Write a call note another rep can use",
    excerpt: "A useful handover answers three questions. What did the buyer decide? What is still open? Who follows up and when?",
    body: [
      "A note like “Interested, call later” forces the next rep to repeat the conversation. Record the specific need and the constraint in the buyer’s own terms.",
      "For example, “Buyer wants five seats. Finance needs an annual quote before Friday. Neha will send it Thursday morning and call Friday at 3 pm.” This gives the next rep a clear starting point.",
      "Save the note on the lead, then create the dated follow-up. Before ending the day, check that every call with a promised action has an owner and a due date.",
    ],
  },
];

function BlogPage() {
  return (
    <PageShell>
      <Reveal>
        <section className="py-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss ring-1 ring-black/5 backdrop-blur">
            Blog
          </span>
          <h1 className="mx-auto mt-5 max-w-[22ch] font-display text-3xl leading-[1.1] text-pretty sm:text-5xl">
            Sales guides and free tools
          </h1>
          <p className="mx-auto mt-5 max-w-[48ch] text-base text-moss sm:text-lg">
            Short, practical writing on pipeline, forecasting, and the daily habits of teams that
            hit their number.
          </p>
        </section>
      </Reveal>

      <section aria-label="Featured sales resources" className="mb-12 grid gap-5 md:grid-cols-3">
        {reading.map(post=><a key={post.slug} href={"/"+post.slug} className="card-solid hover-lift flex flex-col rounded-3xl p-6">
          <span className="eyebrow">{post.tag}</span>
          <h2 className="mt-5 font-display text-2xl leading-tight">{post.title}</h2>
          <p className="mt-4 mb-7 text-sm leading-6 text-moss">{post.description}</p>
          <span className="mt-auto font-semibold">Open resource →</span>
        </a>)}
      </section>
      <h2 className="mb-5 font-display text-2xl">Short reads for sales managers</h2>
      <section className="grid gap-4 sm:grid-cols-2">
        {POSTS.map((post, i) => (
          <Reveal key={post.title} delay={i * 90} className="hover-lift">
            <article className="h-full rounded-[min(1.2vw,18px)] bg-white/55 p-6 ring-1 ring-black/5 backdrop-blur-lg transition-colors hover:bg-white/75">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-mist px-3 py-0.5 text-xs font-semibold text-forest">
                  {post.tag}
                </span>
                <span className="text-xs text-moss">1 min read</span>
              </div>
              <h2 className="mt-4 font-display text-xl text-pretty">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-moss">{post.excerpt}</p>
              <details className="group mt-4">
                <summary className="cursor-pointer py-2 text-sm font-semibold text-forest">
                  <span className="group-open:hidden">Read article</span>
                  <span className="hidden group-open:inline">Close article</span>
                  <span className="sr-only"> — {post.title}</span>
                </summary>
                {post.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-sm leading-7 text-forest">{paragraph}</p>
                ))}
              </details>
            </article>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="py-12 text-center">
          <p className="text-sm text-moss">Want to see these workflows in SalesFlow Hub?</p>
          <Link
            to="/"
            hash="demo"
            className="mt-4 inline-flex items-center rounded-full bg-vivid px-6 py-3 text-sm font-semibold text-forest ring-1 ring-vivid transition-transform hover:scale-[1.02]"
          >
            Book a demo
          </Link>
        </section>
      </Reveal>
    </PageShell>
  );
}
