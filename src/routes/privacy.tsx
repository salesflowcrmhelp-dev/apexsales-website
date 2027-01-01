import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("/privacy", "Privacy Policy | SalesFlow Hub", "Read how SalesFlow Hub handles personal information, protects sales data and responds to privacy questions and requests."),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    "title": "Account and website information",
    "copy": "We use your name, work email, phone number, company details and role to respond to demo requests, set up your account, verify sign-ins and manage team access. If you contact support, we use your message and any attachments to resolve your request."
  },
  {
    "title": "Information in your CRM",
    "copy": "Your company decides which contacts, lead details, notes, documents, tasks, meetings and sales records to enter. We process them to run the pipeline, show reports, manage follow-ups and deliver the notifications and integrations your team configures. We do not sell your data."
  },
  {
    "title": "Billing and service records",
    "copy": "We use plan details, payment amounts, dates and transaction references to verify payments and handle billing queries. Sign-in events, device information, audit logs, errors and usage records help us protect accounts, diagnose issues and improve the service."
  },
  {
    "title": "Browser storage",
    "copy": "We use cookies and browser storage for sessions, preferences and product usage information. You can clear site data in your browser. Doing so may sign you out or reset preferences."
  },
  {
    "title": "Who can access information",
    "copy": "Workspace access depends on your company and assigned role. Authorized support staff may need access to investigate problems or protect the service. When you connect another service, it may receive the information needed to perform the action you request."
  },
  {
    "title": "Hosting and backups",
    "copy": "Our primary CRM database runs on Supabase in Tokyo, Japan. Cloudflare serves the application, Supabase provides authentication and storage, and Resend handles service emails. GitHub Actions runs database backups and Backblaze B2 stores encrypted copies. These providers may process information outside India."
  },
  {
    "title": "How long we keep data",
    "copy": "We keep workspace information to provide the service. Closing a workspace is separate from cancelling renewal. We may retain records for billing, security, dispute resolution and legal obligations. Deleted information may remain in encrypted backups until they expire on the backup rotation."
  },
  {
    "title": "Requests and complaints",
    "copy": "Email salesflowcrmhelp@gmail.com to request access, correction, export or deletion, withdraw consent where applicable, or raise a privacy concern. Include your workspace email and what you need. We may verify your identity. If another company entered your details in its CRM, contact that company too. Never send passwords, one-time codes or full bank details."
  }
];

function PrivacyPage() {
  return (
    <PageShell>
      <section className="py-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss ring-1 ring-black/5 backdrop-blur">
          Privacy
        </span>
        <h1 className="mt-5 max-w-[20ch] font-display text-3xl leading-[1.1] text-pretty sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-5 max-w-[52ch] text-base text-moss sm:text-lg">
          Effective 24 December 2026. This policy covers the SalesFlow Hub website and CRM.
        </p>
      </section>

      <section className="grid gap-4 pb-12 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <div key={s.title} className="rounded-[min(1.2vw,18px)] bg-white/55 p-6 ring-1 ring-black/5 backdrop-blur-lg">
            <h2 className="font-display text-xl">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-moss">{s.copy}</p>
          </div>
        ))}
      </section>
      <section className="pb-8 text-sm text-forest">
        <h2 className="font-display text-xl">Optional website analytics</h2>
        <p className="my-3">If you allow analytics, Google Analytics uses cookies to measure page visits and completed demo requests on salesflowhub.cloud. Google receives usage, browser and device information. We do not send demo form fields or chat messages to Analytics. This choice does not affect CRM access. You can withdraw permission here at any time.</p>
        <button type="button" className="underline" onClick={() => window.dispatchEvent(new Event("sfh:preferences"))}>Change analytics preferences</button>
      </section>
      <p className="pb-10 text-sm text-forest"><a className="underline" href="mailto:salesflowcrmhelp@gmail.com">Contact us about privacy</a> · <a className="underline" href="https://app.salesflowhub.cloud/terms">Terms of Service</a></p>
    </PageShell>
  );
}
