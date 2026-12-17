import { Link } from "react-router-dom";
import { ArrowRight, Landmark, GitBranch, Activity, ShieldCheck, Users, Check, Sparkles, Layers, Zap, CreditCard, Receipt, Smartphone, BadgeCheck, BarChart3, Send, RefreshCw } from "lucide-react";
import { Reveal, Eyebrow, IconBox, GhostLink, TONES, toneText, toneBar, type Tone } from "../components/ui";
import RailOrbit from "../components/RailOrbit";
import CountUp from "../components/CountUp";
import FintechFeatures from "../components/FintechFeatures";
import { BrandLogo, type BrandKey } from "../components/BrandLogo";

const stats = [["Multi-provider", "Gateway orchestration"], ["Market-aware", "Routing policies"], ["Multi-currency", "Payment flows"], ["Configurable", "Risk controls"]];

const capabilities = [
  { icon: CreditCard, tag: "Payments", title: "Payment Orchestration", desc: "A target model for coordinating providers; routing and retries require backend implementation.", to: "/products/payment-orchestration" },
  { icon: Landmark, tag: "Banking", title: "Connected Banking", desc: "A provider-dependent model for account, statement and transfer workflows across markets.", to: "/products/connected-banking" },
  { icon: Receipt, tag: "Payments", title: "Local payment methods", desc: "Offer regional bank, wallet and alternative payment methods where connected providers support them.", to: "/products/payment-orchestration" },
  { icon: Smartphone, tag: "Collections", title: "UPI Collections", desc: "Retain UPI as an India-specific option alongside cards, bank payments, wallets and regional APMs.", to: "/products/payment-orchestration" },
  { icon: BadgeCheck, tag: "Compliance", title: "Verification & KYC", desc: "Market-specific identity, business and bank checks through configured providers.", to: "/products/verification-suite" },
  { icon: BarChart3, tag: "Operations", title: "Reconciliation", desc: "A backend service must ingest settlement records, compare transactions and surface exceptions.", to: "/platform" },
  { icon: Send, tag: "Payouts", title: "Payouts & Disbursements", desc: "Coordinate local payout rails where a compatible banking or gateway provider is configured.", to: "/products/connected-banking" },
  { icon: RefreshCw, tag: "Escrow", title: "Escrow Management", desc: "Escrow availability, holding arrangements and releases depend on regulated providers and local law.", to: "/products/escrow" },
];

const useCases: { title: string; desc: string; tone: Tone }[] = [
  { title: "Market-aware method selection", desc: "Present payment methods enabled for a merchant's market by its connected providers.", tone: "teal" },
  { title: "Provider-based routing", desc: "Apply configured routing policies across available gateway connections.", tone: "emerald" },
  { title: "Cross-border operations", desc: "Keep transaction, presentment and settlement currencies explicit for each provider flow.", tone: "pink" },
];

const challenges = [
  { icon: GitBranch, title: "Fragmented payment providers", desc: "Card networks, bank rails, wallets and regional APMs each bring different APIs, statuses and settlement rules." },
  { icon: ShieldCheck, title: "Market-specific requirements", desc: "Currencies, payment methods, compliance obligations and data-residency rules vary by jurisdiction." },
  { icon: Users, title: "Cross-border operations", desc: "Merchants need clear control over transaction currencies, FX handling, provider coverage and settlement destinations." },
];

const why = [
  { icon: GitBranch, title: "Configurable Routing", desc: "Route only to enabled providers using explicit merchant, market and payment-method policies." },
  { icon: Layers, title: "Unified Orchestration", desc: "Normalize provider-specific payment flows while retaining their regional requirements." },
  { icon: ShieldCheck, title: "Risk Engine", desc: "A production rule store, risk scorer and decision service are backend work; this repository does not implement them." },
  { icon: Zap, title: "Provider-aware Resilience", desc: "Retry and fallback behavior must follow each provider's idempotency and transaction-state rules." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="top" className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 grid-bg-dark [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]" />
        <div className="absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(47,127,88,.35),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-14 md:pt-16 md:pb-16 grid items-center gap-10 lg:gap-12 lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
              <span className="w-2 h-2 rounded-full bg-brand pulse-dot" />
              Global payment orchestration, with regional methods
            </div>
            <h1 className="mt-7 font-display font-extrabold text-[44px] leading-[0.98] sm:text-6xl lg:text-[70px]">
              <span className="line-mask"><span>Global Payment</span></span>
              <span className="line-mask text-white/55"><span style={{ animationDelay: ".12s" }}>Orchestration</span></span>
              <span className="stamp mt-2 inline-block rounded-xl bg-brand px-3 pb-1 text-ink">Across Providers &amp; Markets</span>
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
              Coordinate payment flows across configured gateways, currencies and regional methods. Provider availability, risk services and settlement coverage depend on each deployment.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-xl btn-grad px-6 py-3.5 font-semibold !shadow-[3px_3px_0_#3B82F655]">
                Talk to our team <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/platform" className="group inline-flex items-center gap-2 rounded-xl border-[1.5px] border-white/25 px-6 py-3.5 font-semibold text-white hover:border-brand hover:text-brand transition-colors">
                Explore the Platform <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
              {[{ icon: Landmark, label: "Multi-rail payments" }, { icon: GitBranch, label: "Flexible routing" }, { icon: Activity, label: "Payment visibility" }].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/[.03] p-3 text-left hover:border-brand/50 transition-colors">
                  <item.icon className="w-4 h-4 text-brand" />
                  <p className="mt-2 text-[13px] font-medium leading-tight text-white/85">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150} className="relative"><RailOrbit /></Reveal>
        </div>
        <div className="relative border-y border-white/10 bg-brand text-ink overflow-hidden">
          <div className="marquee flex w-max gap-10 py-3 font-mono text-sm font-semibold uppercase tracking-wider">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-10" aria-hidden={k === 1}>
                {["Credit cards", "Debit cards", "Bank transfers", "Digital wallets", "UPI (India)", "Regional APMs", "Cross-border", "Multiple currencies", "Digital assets (provider required)"].map((r) => (
                  <span key={r} className="flex items-center gap-10">{r}<span className="w-1.5 h-1.5 rounded-full bg-ink" /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 rounded-2xl border-[1.5px] border-ink bg-white overflow-hidden shadow-[6px_6px_0_#0A1F3C]">
            {stats.map(([v, l], i) => (
              <Reveal key={l} delay={i * 80} className={`group p-6 md:p-8 border-ink ${i % 2 ? "border-l-[1.5px]" : ""} ${i > 1 ? "border-t-[1.5px] md:border-t-0" : ""} ${i === 2 ? "md:border-l-[1.5px]" : ""} hover:bg-brand transition-colors`}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sub group-hover:text-ink">0{i + 1} / {l}</p>
                <p className="mt-3 font-display font-extrabold text-4xl md:text-[52px] leading-none text-fg"><CountUp value={v} /></p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PAYMENT METHODS */}
      <section className="bg-paper border-b border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-12 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sub">Global networks and regional methods →</p>
          <div className="flex-1 w-full grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {([
              ["visa", "Visa"],
              ["mastercard", "Mastercard"],
              ["amex", "Amex"],
              ["googlepay", "Google Pay"],
              ["applepay", "Apple Pay"],
              ["paypal", "PayPal"],
              ["upi", "PhonePe"],
            ] as [BrandKey, string][]).map(([k, n]) => (
              <div key={k} className="group flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 py-3 hover:border-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#0A1F3C] transition-all">
                <BrandLogo name={k} className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold text-fg/70 group-hover:text-fg">{n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="wash-sand py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <Eyebrow>The Challenge</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-5xl tracking-tight">Payments vary by market, provider and currency</h2>
            <p className="mt-5 text-lg text-sub">A global orchestration layer must account for local methods, provider capabilities, settlement rules and regulation.</p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 100} className="group card card-hover relative overflow-hidden p-7">
                <span className={`absolute inset-x-0 top-0 h-1 ${toneBar[(["pink", "amber", "teal"] as Tone[])[i]]}`} />
                <IconBox icon={c.icon} tone={TONES[i % 6]} />
                <h3 className="mt-6 font-display font-semibold text-lg">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-sub">{c.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE */}
      <section className="wash-peach py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <Eyebrow>One Infrastructure</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-5xl tracking-tight">A model for payments across providers and markets</h2>
            <p className="mt-5 text-lg text-sub">TranzactraAI is positioned as a provider-neutral orchestration layer. Payment acceptance, local methods and settlement are available only where a deployment has the required provider integrations.</p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 4) * 80}>
                <Link to={c.to} className="group flex flex-col h-full rounded-2xl bg-white border border-line p-6 card-hover transition-all duration-300">
                  <IconBox icon={c.icon} tone={TONES[i % 6]} />
                  <span className={`mt-4 text-[11px] font-semibold uppercase tracking-wider ${toneText[TONES[i % 6]]}`}>{c.tag}</span>
                  <h3 className="mt-1 font-semibold text-fg">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sub flex-1">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-fg group-hover:text-teal-600 transition-colors">Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 via-white to-teal-50 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-pink-600"><Sparkles className="w-3.5 h-3.5" /> Roadmap</p>
              <h3 className="mt-2 font-display font-semibold text-xl md:text-2xl max-w-2xl">Plan routing policies, transaction monitoring and reconciliation services.</h3>
              <p className="mt-2 text-sm text-sub">These backend capabilities are not implemented in this frontend.</p>
            </div>
            <GhostLink to="/platform">View roadmap <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></GhostLink>
          </Reveal>
        </div>
      </section>

      {/* FINTECH CAPABILITIES */}
      <FintechFeatures />

      {/* WHY */}
      <section className="relative overflow-hidden bg-white py-20 md:py-28 border-y border-line">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <Eyebrow tone="emerald">Why TranzactraAI</Eyebrow>
            <h2 className="mt-6 font-display font-extrabold text-4xl md:text-[56px] leading-[1.02] text-fg">Built for payment operations across markets</h2>
            <p className="mt-6 text-lg text-sub leading-relaxed">The target architecture treats provider lifecycle, market rules, currency context and safe transaction recovery as explicit integration responsibilities.</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-fg/85">
              {["Normalize provider payment states", "Route by configured market and method", "Keep transaction and settlement currencies explicit", "Apply configured risk rules before routing", "Reconcile from provider settlement data", "Retry only when provider state and idempotency allow"].map((t) => (
                <li key={t} className="flex gap-3 border-b border-line pb-3"><span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-md bg-teal-100 text-teal-700"><Check className="w-3 h-3" /></span>{t}</li>
              ))}
            </ul>
            <Link to="/contact" className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-charcoal transition-colors">Talk to our team <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 100} className={`group card card-hover bg-paper p-6 ${i % 2 ? "sm:translate-y-8" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid place-items-center w-11 h-11 rounded-lg ${["bg-teal-100 text-teal-700", "bg-amber-100 text-amber-700", "bg-pink-100 text-pink-700", "bg-emerald-100 text-emerald-700"][i]}`}><w.icon className="w-5 h-5" /></span>
                  <span className="font-mono text-xs text-sub">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display font-extrabold text-lg">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sub">{w.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="wash-warm border-t border-line py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <Eyebrow>Orchestration patterns</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-5xl tracking-tight">Global orchestration use cases</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {useCases.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="card card-hover relative overflow-hidden p-7">
                <span className={`absolute inset-x-0 top-0 h-1 ${toneBar[item.tone]}`} />
                <h3 className={`font-display font-extrabold text-xl ${toneText[item.tone]}`}>{item.title}</h3>
                <p className="mt-5 text-fg/85 leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
