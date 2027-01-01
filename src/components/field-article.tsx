import { useState } from "react";
import { PageShell } from "@/components/site";
import { reading } from "@/lib/reading";

export function estimate(seats:number, leads:number, rate:number) {
  const tiers = [
    {name:"Starter", seats:5, leads:1000, price:499},
    {name:"Growth", seats:15, leads:5000, price:1499},
    {name:"Pro", seats:30, leads:20000, price:2999},
  ];
  const valid = Number.isInteger(seats) && seats > 0 && Number.isInteger(leads) && leads >= 0 && Number.isFinite(rate) && rate >= 0;
  const tier = valid ? tiers.find(t => t.seats >= seats && t.leads >= leads) : undefined;
  return { valid, tier, quoted: seats * rate * 12 };
}
const inr = (n:number) => "₹" + n.toLocaleString("en-IN",{maximumFractionDigits:2});
function Costs(){
  const [values, set] = useState(["8","3000","500"]);
  const {valid,tier,quoted} = estimate(...values.map(x=>x.trim()==="" ? NaN : Number(x)) as [number,number,number]);
  return <section className="my-8 rounded-3xl bg-white/80 p-6 ring-1 ring-black/10">
    <h2 className="font-display text-xl">Estimate a year of CRM costs</h2>
    <div className="my-5 grid gap-4 sm:grid-cols-3">{["Users","Leads","Quote per user (₹/mo)"].map((label,i)=>
      <label key={label} className="text-sm font-semibold">{label}<input type="number" min={i===0?1:0} step={i===2?"any":1} value={values[i]} onChange={e=>set(values.map((v,k)=>k===i?e.target.value:v))} className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base"/></label>)}</div>
    <div aria-live="polite" className="rounded-xl bg-mist p-4 leading-7">
      {!valid ? "Enter whole user and lead counts, at least one user and a non-negative rate." : <>
        {tier ? <p><strong>{tier.name}</strong> · {inr(tier.price)}/month or {inr(tier.price*10)}/year</p> : <p>Above published limits. <a className="underline" href="/#demo">Request a custom quote</a>.</p>}
        <p>Per-user quote for 12 months · <strong>{inr(quoted)}</strong></p></>}
    </div>
    <p className="mt-3 text-sm text-moss">Capacity estimate only. Excludes taxes, add-ons and one-time charges. Your inputs stay in this browser.</p>
  </section>;
}
export function FieldArticle({index, intro, sections}:{index:number;intro:string;sections:string[][]}){
 const post=reading[index];
 return <PageShell><article className="mx-auto max-w-3xl py-14 text-forest">
  <a href="/blog" className="text-sm font-semibold underline underline-offset-4">SalesFlow Hub blog</a>
  <h1 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">{post.title}</h1>
  <p className="mt-4 text-sm text-moss">SalesFlow Hub team · <time dateTime="2027-01-01">1 January 2027</time></p>
  <p className="my-6 text-lg leading-8">{intro}</p>
  {index===0 && <a href="/sales-lead-tracker.csv" download className="inline-block rounded-full bg-forest px-6 py-3 font-semibold text-paper">Download free CSV template</a>}
  {index===2 && <Costs/>}
  {sections.map(([heading,...body],i)=><section key={heading} className="mt-10">
    <h2 className="font-display text-2xl">{heading}</h2>
    {body.map(p=>p.startsWith("“")?<blockquote key={p} className="mt-5 rounded-2xl bg-white/70 p-6 text-lg leading-8">{p}</blockquote>:<p key={p} className="mt-4 leading-8">{p}</p>)}
    {index===0&&i===1&&<code className="mt-4 block break-all rounded-xl bg-forest p-4 text-sm text-paper">{'=IF(OR(D2="Won",D2="Lost"),"Closed",IF(G2="","Set date",IF(G2<TODAY(),"Overdue",IF(G2=TODAY(),"Today","Upcoming"))))'}</code>}
  </section>)}
  <nav aria-label="Further reading" className="mt-12 grid gap-4 rounded-3xl bg-white/70 p-6 font-semibold underline underline-offset-4">
    {reading.filter(r=>r.slug!==post.slug).map(r=><a key={r.slug} href={"/"+r.slug}>{r.title}</a>)}
    <a href="/compare">Compare CRM options</a><a href="/pricing">Check plan limits and prices</a>
  </nav>
 </article></PageShell>;
}
