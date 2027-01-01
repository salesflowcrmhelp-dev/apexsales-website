import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { FieldArticle } from "@/components/field-article";
import { reading } from "@/lib/reading";

const post = reading[2];
export const Route = createFileRoute("/crm-cost-calculator")({
  head: () => pageHead("/crm-cost-calculator",post.title + " | SalesFlow Hub",post.description,{article:post.title}),
  component: Article,
});
function Article(){
  return <FieldArticle index={2} intro={"Count everyone who needs an account, including managers. Then check the lead limit. A team that fits the seat allowance can still outgrow a plan by lead volume."} sections={[
  [
    "Worked example for eight users",
    "Seven reps and one manager share 3,000 leads. Growth is the first SalesFlow Hub plan that covers both limits. It costs ₹1,499 monthly, or ₹17,988 for twelve monthly payments. Annual billing costs ₹14,990, a difference of ₹2,998.",
    "For comparison, a hypothetical quote of ₹500 per user per month costs ₹48,000 for eight people over twelve months. The calculator assumes that same rate for all seats throughout the year. Replace it with your own quote."
  ],
  [
    "When a small team needs a larger plan",
    "Consider four users managing 1,200 leads. Starter covers the people but stops at 1,000 leads. Growth meets both limits. Likewise, a team of twelve managing 8,000 leads needs Pro on volume alone.",
    "The estimate uses capacity only. If weekly owner reports or CSV exports are required, check Growth or higher. If your team needs AI next steps, review Pro. A free tier elsewhere may cover a smaller team."
  ],
  [
    "Compare the full first-year cost",
    "Ask each vendor for a written quote with the billing period, included users, lead or contact limits, migration work and support charges. Add any applicable taxes and optional services separately.",
    "If you expect to hire in July, calculate the per-seat quote for six months at each team size. For a workspace plan, check whether those new hires would cross a seat limit and how an upgrade would be billed."
  ]
]}/>;
}
