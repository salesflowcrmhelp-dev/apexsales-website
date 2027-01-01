import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { FieldArticle } from "@/components/field-article";
import { reading } from "@/lib/reading";

const post = reading[1];
export const Route = createFileRoute("/sales-follow-up-examples")({
  head: () => pageHead("/sales-follow-up-examples",post.title + " | SalesFlow Hub",post.description,{article:post.title}),
  component: Article,
});
function Article(){
  return <FieldArticle index={1} intro={"A useful follow-up names the last decision, explains what is still open and asks one question the buyer can answer. Here is how that works across a single sale."} sections={[
  [
    "After the demo, confirm the next decision",
    "Imagine a distributor comparing order software for two branches. The buyer liked the demo but needs a warehouse manager to check one workflow. A generic thank-you leaves the next meeting undefined.",
    "“Hi Riya, you wanted to check how a return moves between branches. I can show that with a sample order on Thursday at 3 pm. Would that work for your warehouse manager?”",
    "Record the person who needs to attend and the proposed time. Keep the meeting tentative until the buyer confirms. If Thursday is a bad day, ask for a suitable slot before creating a calendar invitation."
  ],
  [
    "After the quote, identify the blocker",
    "The buyer now has two prices. Before offering a discount, find out which assumption is holding up approval.",
    "“Hi Riya, the quote covers both branches from day one. Would a separate estimate for starting with just the Pune branch help your finance team decide?”",
    "If she requests the smaller scope, update the expected deal value and record which quote it refers to. Keep the earlier version in the notes so the forecast does not count both options."
  ],
  [
    "When the buyer goes quiet, offer a pause",
    "“Hi Riya, is the branch rollout still on the agenda this month, or should I close the enquiry for now? I’m happy to pick it up when the timing suits you.”",
    "Use the channel and timing the buyer agreed to. If she asks to stop, end the sequence. If she gives a future month, save that date, move the deal out of this month’s forecast and cancel the old reminders.",
    "Review replies at the end of the week. Count how many buyers agreed to a next step, asked for a pause or declined. Those outcomes tell you more about the pipeline than the number of messages sent."
  ]
]}/>;
}
