import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { ChatWidget } from "@/components/chat-widget";

const logoMark = "/favicon.svg?v=sf31";
const SUPPORT_EMAIL_LINK = "mailto:salesflowcrmhelp@gmail.com?subject=SalesFlow%20Hub%20Inquiry";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
  { to: "/customers", label: "Use cases" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      className="sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-6">
        <Link to="/" onClick={close} className="flex items-center gap-2">
          <span className="flex items-center gap-2">
            <img src={logoMark} alt="" width={32} height={32} className="h-7 w-9 sm:h-8 sm:w-11" />
            <span className="font-display text-base font-extrabold tracking-tight text-[#061343] sm:text-xl">SalesFlow <span style={{color:"#e65300"}}>Hub</span></span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm font-medium text-moss lg:flex">
          {navigation.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3.5 py-1.5 transition-colors hover:text-forest"
              activeProps={{
                className: "bg-vivid/15 font-semibold text-forest ring-1 ring-vivid/40",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            to="/"
            hash="demo"
            className="hidden lg:inline-flex items-center rounded-full bg-forest/5 px-4 py-2 text-sm font-semibold text-forest ring-1 ring-forest/15 transition-colors hover:bg-forest/10"
          >
            Book demo
          </Link>
          <a
            href="https://app.salesflowhub.cloud/login"
            className="btn-shine inline-flex items-center rounded-full bg-forest px-4 py-2 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-forest/90"
          >
            Login
          </a>
          <button type="button" ref={toggle} aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full text-forest hover:bg-mist lg:hidden">
            {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          </button>
        </div>
      </div>
      <nav id="site-menu" aria-label="Mobile navigation" hidden={!open}
        className="absolute inset-x-0 top-full max-h-[75dvh] overflow-auto border-t border-black/5 bg-white p-4 text-sm font-semibold text-forest shadow-xl lg:hidden">
        {navigation.map(({ to, label }) => (
          <Link key={to} to={to} onClick={close} activeOptions={{ exact: true }}
            activeProps={{ className: "bg-mist" }} className="block rounded-xl px-4 py-3 hover:bg-mist">
            {label}
          </Link>
        ))}
        <Link to="/" hash="demo" onClick={close} className="block rounded-xl px-4 py-3 hover:bg-mist">Book a Demo</Link>
        <a href="https://app.salesflowhub.cloud/signup" className="mt-2 block rounded-full bg-vivid px-4 py-3 text-center">Start 7-Day Free Trial</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const productLinks = [
    { label: "Product", to: "/product" },
    { label: "AI Actions", to: "/assistant" },
    { label: "Pricing", to: "/pricing" },
    { label: "Why SalesFlow Hub", to: "/compare" },
    { label: "Use cases", to: "/customers" },
  ];
  const companyLinks = [
    { label: "Blog", to: "/blog" },
    { label: "Guides & resources", to: "/guides" },
    { label: "Privacy policy", to: "/privacy" },
  ];

  return (
    <footer className="relative z-10 mt-16 border-t border-black/5 bg-white/40 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2">
                <img src={logoMark} alt="" width={32} height={32} loading="lazy" className="h-8 w-11" />
                <p className="font-display text-lg font-extrabold tracking-tight text-[#061343]">SalesFlow <span style={{color:"#e65300"}}>Hub</span></p>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-moss">
              Revenue intelligence CRM for Indian sales teams — pipeline, AI
              insights, forecasting and activity tracking in one place.
            </p>
            <a
              href={SUPPORT_EMAIL_LINK}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest/5 px-3 py-1.5 text-xs font-semibold text-forest ring-1 ring-forest/15 transition-colors hover:bg-forest/10"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-3.5"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Contact SalesFlow Hub support
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-forest uppercase">
              Product
            </p>
            <nav className="mt-3 flex flex-col gap-2 text-sm text-moss">
              {productLinks.map((l) => (
                <Link key={l.to} to={l.to} className="transition-colors hover:text-forest">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-forest uppercase">
              Company
            </p>
            <nav className="mt-3 flex flex-col gap-2 text-sm text-moss">
              {companyLinks.map((l) => (
                <Link key={l.to} to={l.to} className="transition-colors hover:text-forest">
                  {l.label}
                </Link>
              ))}
              <a href="https://app.salesflowhub.cloud/terms" className="transition-colors hover:text-forest">Terms of Service</a>
            </nav>
          </div>

        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-moss">© 2026 SalesFlow Hub. All rights reserved.</p>
          <p className="text-xs text-moss">
            Made in India · Prices in INR, GST extra as applicable
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper font-body text-forest">
      {/* Organic mist background — layered drifting glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* fine dot texture, fading out toward the content */}
        <div className="dot-grid absolute inset-0 opacity-70" />
        {/* soft orbs */}
        <div className="orb-a glow-a absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full bg-vivid/20 blur-3xl" />
        <div className="orb-b absolute top-44 -right-32 h-[24rem] w-[24rem] rounded-full bg-mist blur-3xl" />
        <div className="orb-c absolute top-[60%] left-[8%] h-80 w-80 rounded-full bg-moss/15 blur-3xl" />
        <div className="orb-b absolute bottom-[-6rem] right-[18%] h-72 w-72 rounded-full bg-vivid/15 blur-3xl" />
        <div className="orb-a absolute top-[35%] left-[45%] h-64 w-64 rounded-full bg-mist/80 blur-3xl" />
      </div>
      <SiteHeader />
      <main className="relative z-10 mx-auto max-w-6xl px-6">{children}</main>
      <SiteFooter />
      <ChatWidget />
    </div>
  );
}
