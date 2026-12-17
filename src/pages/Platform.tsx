import { Link } from "react-router-dom";
import { Cpu, Layers, Lock, Zap, BarChart3, RefreshCw, ShieldAlert, Globe2, Check, Smartphone, Store, Link2, Monitor, ArrowDown, ArrowRight, CircleDot } from "lucide-react";
import { PageHeader, SimpleCard, Reveal, Eyebrow, TONES, toneBar, toneSoft, toneText, PrimaryLink, type Tone } from "../components/ui";
import { StatsBand, StepsRow, SecurityStrip, FaqSection } from "../components/sections";
import { paymentMethods } from "../data/paymentMethods";

const layers = [
  { icon: Cpu, title: "Routing policies", desc: "Select an enabled provider using explicit market, method, cost, health and merchant rules." },
  { icon: Layers, title: "Normalized payment intent", desc: "Carry amount, ISO 4217 currency, country, method and operation without assuming a single rail." },
  { icon: RefreshCw, title: "Payment lifecycle", desc: "Model payins, payouts, refunds and provider-specific status transitions consistently." },
  { icon: ShieldAlert, title: "Risk Engine", desc: "Target design: versioned rules, transaction verification, risk scoring, fraud detection, suspicious-activity monitoring and allow, review or decline outcomes. No live risk service exists here." },
  { icon: BarChart3, title: "Monitoring and reporting", desc: "Aggregate transaction, provider, currency and settlement events from connected services." },
  { icon: Lock, title: "Security boundaries", desc: "Keep provider secrets and sensitive payment data in server-side, access-controlled services." },
  { icon: Zap, title: "Retry and fallback", desc: "Retry only when provider state, idempotency guarantees and method rules make it safe." },
  { icon: Globe2, title: "Regional configuration", desc: "Resolve available methods, currencies, compliance and settlement by market and provider." },
];

const steps = [
  { title: "Normalize", desc: "Capture amount, ISO currency, merchant and customer markets, payment method and payin or payout intent." },
  { title: "Assess", desc: "Apply configured risk rules and record a reasoned decision before any provider call." },
  { title: "Route and process", desc: "Use an enabled provider adapter; honor its idempotency, authentication and transaction-state rules." },
  { title: "Reconcile", desc: "Ingest provider events and settlement records, preserving FX, fees and settlement currency." },
];

const channels = [{ icon: Monitor, label: "Merchant checkout" }, { icon: Smartphone, label: "Client application" }, { icon: Store, label: "Operator console" }, { icon: Link2, label: "Payment links" }];
const core: { label: string; tone: Tone }[] = [{ label: "Routing", tone: "amber" }, { label: "Risk", tone: "pink" }, { label: "Reconciliation", tone: "teal" }, { label: "Ledger", tone: "emerald" }, { label: "Webhooks", tone: "amber" }];

const roadmap: { phase: string; status: string; tone: Tone; items: string[] }[] = [
  { phase: "Provider connectivity", status: "Backend required", tone: "teal", items: ["Gateway and acquirer adapters", "Credential management", "Provider capability discovery"] },
  { phase: "Global transaction model", status: "Backend required", tone: "amber", items: ["ISO currency and market context", "FX quotes and settlement currencies", "Provider-specific status mapping"] },
  { phase: "Risk Engine", status: "Backend required", tone: "pink", items: ["Versioned rule configuration", "Risk decisions and reason codes", "Review queues and audit events"] },
  { phase: "Operations", status: "Backend required", tone: "emerald", items: ["Wallet ledger, payins, payouts and refunds", "Settlement ingestion and reconciliation", "Webhooks, notifications and reporting"] },
];

const boundaries = [
  ["Payment intent", "Amount, ISO 4217 currency, markets and method", "No API contract or validation service"],
  ["Risk decision", "Rules, score, decision and reason codes", "No rule store or risk service"],
  ["Gateway routing", "Select an enabled provider and safe fallback", "No provider adapters or credentials"],
  ["Transaction operations", "Payins, payouts, refunds and notifications", "No transaction service or webhook processor"],
  ["Wallet management", "Balances, ledger entries, limits and supported wallet operations", "No wallet service or ledger"],
  ["Settlement", "Provider reports, FX, fees and reconciliation", "No ledger, settlement feed or reporting store"],
];

const faqs = [
  { q: "Which payment methods are available?", a: "Availability depends on the gateway connections, merchant country, currency, provider contract and local rules. This repository does not include gateway integrations." },
  { q: "How are currencies and FX handled?", a: "A production integration must distinguish transaction, presentment and settlement currencies and use provider-supplied FX terms. No conversion service is implemented here." },
  { q: "Is UPI still supported?", a: "UPI remains a regional, India-specific method. A compatible provider integration is required; it is not implemented in this frontend." },
  { q: "Does this project include a live Risk Engine?", a: "No. This repository contains a frontend only. A production Risk Engine needs backend rule evaluation, persistence, audit logging and operational review." },
  { q: "Are crypto payments built in?", a: "No native crypto connector is included. Any digital-asset flow would require a compliant provider and jurisdiction-specific review." },
];

export default function Platform() {
  return (
    <>
      <PageHeader eyebrow="Platform" title="Global payment orchestration" subtitle="A provider-neutral target architecture for market-aware routing, multiple currencies and regional payment methods. Availability depends on deployed backend services and configured providers." />
      <StatsBand stats={[{ value: "Multi-provider", label: "Gateway model" }, { value: "ISO 4217", label: "Currency context" }, { value: "Market-aware", label: "Method selection" }, { value: "Rule-based", label: "Risk design" }]} />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
          This repository is a frontend prototype. It contains no payment API, gateway adapters, transaction database, admin or merchant application, settlement pipeline, or executable Risk Engine. The architecture below describes system responsibilities, not live integrations.
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <Reveal>
            <Eyebrow>Architecture</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">A single layer between your business and every rail</h2>
            <p className="mt-4 text-lg text-sub leading-relaxed">A production orchestration flow should normalize merchant intent, evaluate configured risk rules, route only to enabled providers, and reconcile provider outcomes. This website does not execute those steps.</p>
            <ul className="mt-6 space-y-3 text-fg/80">
              {["Keep payment and settlement currencies distinct", "Resolve methods and compliance by market", "Keep provider credentials and decisions server-side"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-emerald-600 shrink-0" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="card p-5 sm:p-7 bg-gradient-to-b from-white to-soft">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sub">Channels</p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {channels.map((c) => (
                <div key={c.label} className="flex items-center gap-2 rounded-xl bg-white border border-line px-3 py-2.5 text-xs font-medium"><c.icon className="w-4 h-4 text-sub" />{c.label}</div>
              ))}
            </div>
            <div className="flex justify-center py-2"><ArrowDown className="w-4 h-4 text-sub" /></div>
            <div className="rounded-2xl bg-ink p-4 sm:p-5 text-white">
              <div className="flex items-center justify-between">
                <p className="font-display font-semibold">TranzactraAI Core</p>
                <span className="flex items-center gap-1.5 text-[11px] text-amber-300"><CircleDot className="w-3 h-3" /> Reference architecture</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {core.map((c) => <span key={c.label} className="flex items-center gap-2 rounded-lg bg-white/[.06] border border-white/10 px-3 py-1.5 text-xs"><span className={`w-2 h-2 rounded-full ${toneBar[c.tone]}`} />{c.label}</span>)}
              </div>
            </div>
            <div className="flex justify-center py-2"><ArrowDown className="w-4 h-4 text-sub" /></div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sub">Method families · provider-dependent</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {paymentMethods.map((method, i) => <span key={method.name} className={`rounded-full px-3 py-1 text-xs font-semibold ${toneSoft[TONES[i % 6]]} ${toneText[TONES[i % 6]]}`}>{method.name}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wash-sand border-y border-line py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Payment method coverage</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Global method families, enabled by provider</h2>
            <p className="mt-4 text-lg text-sub">These are orchestration categories, not a claim that a gateway is connected. Method availability, supported countries, currencies and settlement terms must be verified for each provider and merchant.</p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paymentMethods.map((method, i) => (
              <Reveal key={method.name} delay={(i % 3) * 60} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{method.name}</h3>
                  <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800">{method.coverage}</span>
                </div>
                <p className="mt-3 text-sm text-sub">{method.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="wash-mint border-y border-line py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl"><Eyebrow>Platform modules</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Backend capabilities required</h2></Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {layers.map((l, i) => <SimpleCard key={l.title} {...l} tone={TONES[i % 6]} delay={(i % 4) * 80} />)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl"><Eyebrow>Target transaction flow</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">From checkout intent to settlement record</h2></Reveal>
          <StepsRow steps={steps} />
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="bg-soft border-y border-line py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Roadmap</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">What we're building next</h2>
            <p className="mt-3 text-lg text-sub">These are backend implementation areas, not features currently delivered by this frontend.</p>
          </Reveal>
          <div className="relative mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {roadmap.map((r, i) => (
              <Reveal key={r.phase} delay={i * 90} className="card p-6 relative overflow-hidden">
                <span className={`absolute inset-x-0 top-0 h-1 ${toneBar[r.tone]}`} />
                <div className="flex items-center justify-between">
                  <p className="font-display font-extrabold text-lg">{r.phase}</p>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${toneSoft[r.tone]} ${toneText[r.tone]}`}>{r.status}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {r.items.map((it) => <li key={it} className="flex gap-2.5 text-sm text-fg/80"><span className={`mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full ${toneBar[r.tone]}`} />{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Integration boundaries */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl"><Eyebrow>Integration boundaries</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Provider adapters define real coverage</h2><p className="mt-4 text-lg text-sub">No gateway, acquirer, wallet, crypto, banking or ERP connector is present in this source tree. Integrations must be built and verified individually; do not infer availability from a method label or diagram.</p></Reveal>
        </div>
      </section>

      {/* System boundaries */}
      <section className="wash-blush border-y border-line py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center"><Eyebrow>Implementation plan</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Backend capabilities this frontend still needs</h2></Reveal>
          <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[720px] text-sm">
              <thead><tr className="border-b border-line"><th className="text-left p-4 font-semibold">Stage</th><th className="text-left p-4 font-semibold">Target responsibility</th><th className="text-left p-4 font-semibold text-sub">Current repository</th></tr></thead>
              <tbody>
                {boundaries.map(([stage, responsibility, gap]) => (
                  <tr key={stage} className="border-b border-line last:border-0">
                    <td className="p-4 font-semibold">{stage}</td>
                    <td className="p-4 text-fg/85">{responsibility}</td>
                    <td className="p-4 text-sub">{gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <PrimaryLink to="/contact">Talk to our team <ArrowRight className="w-4 h-4" /></PrimaryLink>
            <Link to="/developers" className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-6 py-3.5 font-semibold hover:border-black/40 transition-colors">Read the docs</Link>
          </div>
        </div>
      </section>

      <SecurityStrip />
      <FaqSection faqs={faqs} title="Platform FAQs" />
    </>
  );
}
