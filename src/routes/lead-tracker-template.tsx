import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { FieldArticle } from "@/components/field-article";
import { reading } from "@/lib/reading";

const post = reading[0];
export const Route = createFileRoute("/lead-tracker-template")({
  head: () => pageHead("/lead-tracker-template",post.title + " | SalesFlow Hub",post.description,{article:post.title}),
  component: Article,
});
function Article(){
  return <FieldArticle index={0} intro={"Start with one row per opportunity. The buyer’s next agreed action belongs in its own column so a rep can filter today’s work without reading every note."} sections={[
  [
    "What goes in the tracker?",
    "The CSV contains three fictional deals. Import it into a blank spreadsheet. Keep the first row as column headings. Set the date columns to dates and the value column to Indian rupees. Replace the examples before you begin.",
    "Give every deal a stable ID. A buyer who requests a renewal and a separate expansion has two opportunities. Keep two rows with different IDs, even if the company and email match. A second call about the same renewal updates the original row."
  ],
  [
    "Turn the sheet into a call list",
    "Freeze the headers, turn on filters and select one owner. Exclude Won and Lost, then sort Next follow-up from earliest to latest. Run a second filter for blank dates so an unscheduled lead cannot slip through.",
    "For a flag in column J, put the formula below in J2 and fill down. It uses the stage in D and the follow-up date in G. If the result looks wrong, check that the date is a real spreadsheet date."
  ],
  [
    "A five-minute handover",
    "Suppose Asha is away on 5 January. Filter for her open deals. Assign each one to the covering rep and leave the date intact. The new owner can see that the buyer wants two delivery options before approving the quote. “Call again” would leave that detail out.",
    "Keep the sheet restricted to the people working on these deals. Before moving to a CRM, export a copy and test a few rows. Check the field mapping, owner names, dates and values against the original before importing a full list."
  ]
]}/>;
}
