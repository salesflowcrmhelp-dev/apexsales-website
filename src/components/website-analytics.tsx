import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

const id = "G-1KFTF1ZZM8";
const key = "sfh-web-analytics-v1";
const pages = new Set(["/", "/product", "/pricing", "/packages", "/guides", "/blog", "/privacy", "/customers", "/compare", "/assistant", "/lead-tracker-template", "/sales-follow-up-examples", "/crm-cost-calculator"]);
type Choice = "yes" | "no" | null;
const win = () => window as Window & { dataLayer?: unknown[]; [k: string]: unknown };
function tag(..._args: unknown[]) {
  const w = win();
  (w.dataLayer ??= []).push(arguments);
}
function read(): Choice {
  try {
    const stored = localStorage.getItem(key);
    if (stored === "yes" || stored === "no") return stored;
  } catch { return "no"; }
  return null;
}
let last = "";
export function WebsiteAnalytics() {
  const path = useRouterState({select: s => s.location.pathname});
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (location.hostname !== "salesflowhub.cloud") return;
    const sync = () => { const v = read(); setChoice(v); setOpen(v === null); };
    const show = () => setOpen(true);
    sync();
    window.addEventListener("sfh:preferences", show);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("sfh:preferences", show);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    if (choice !== "yes" || !pages.has(path) || location.hostname !== "salesflowhub.cloud") {
      win()["ga-disable-" + id] = true;
      last = "";
      return;
    }
    win()["ga-disable-" + id] = false;
    const page_location = location.origin + path;
    let ref = "";
    try { ref = document.referrer ? new URL(document.referrer).origin : ""; } catch { /* no referrer */ }
    if (!document.getElementById("sfh-ga")) {
      tag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
      tag("js",new Date());
      tag("config",id,{send_page_view:false, page_location, page_referrer:ref, cookie_domain:"none", allow_google_signals:false, allow_ad_personalization_signals:false});
      const script = document.createElement("script");
      script.id = "sfh-ga";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
    }
    const send = (name: string) => tag("event",name,{send_to:id,page_location,page_referrer:ref,page_title:document.title});
    if (last !== path) { last = path; send("page_view"); }
    const demo = () => { if (path === "/") send("generate_lead"); };
    window.addEventListener("sfh:demo-success",demo);
    return () => window.removeEventListener("sfh:demo-success",demo);
  }, [choice,path]);
  function save(value: Choice) {
    try { localStorage.setItem(key,value || "no"); } catch { /* session only */ }
    if (value === "no") {
      win()["ga-disable-" + id] = true;
      for (const name of ["_ga","_ga_1KFTF1ZZM8"]) document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
    }
    setChoice(value);
    setOpen(false);
  }
  if (!open) return null;
  return <aside aria-label="Analytics preferences" className="fixed bottom-4 left-4 z-[100] max-w-sm rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-900 shadow-lg" style={{width:"min(360px, calc(100vw - 32px))"}}>
    <strong>Allow website analytics?</strong>
    <p className="my-2">We use optional Google Analytics cookies to measure visits and demo requests. <a className="underline" href="/privacy">Privacy details</a></p>
    <div className="flex gap-2">{(["no","yes"] as const).map(v=><button key={v} type="button" className="flex-1 rounded-lg border border-slate-400 px-3 py-2 font-semibold hover:bg-slate-100" onClick={()=>save(v)}>{v==="yes"?"Allow":"Decline"}</button>)}</div>
  </aside>;
}
