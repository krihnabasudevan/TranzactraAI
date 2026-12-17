import { BrandLogo, brandHex } from "../components/BrandLogo";
import { Gauge, RotateCcw, GitPullRequest, ShieldCheck as Shield, Bell, Boxes, MessagesSquare, Activity as Pulse, LifeBuoy } from "lucide-react";
import { toneSoft, toneText, SimpleCard } from "../components/ui";
import { FaqSection } from "../components/sections";
import { Link } from "react-router-dom";
import { BookOpen, FlaskConical, Mail, Webhook, Code2, Terminal, ArrowRight } from "lucide-react";
import { PageHeader, Reveal, Eyebrow, IconBox } from "../components/ui";

const code = `// Illustrative request shape only; no live API is included
POST /v1/payments
{
  "amount": "25.00",
  "currency": "USD",
  "merchant_country": "US",
  "payment_method": "card",
  "routing_policy": "configured"
}`;

const cards = [
  { icon: BookOpen, title: "Integration model", desc: "Review the target provider, currency, risk and transaction lifecycle boundaries.", to: "/resources/documentation" },
  { icon: FlaskConical, title: "Sandbox status", desc: "No payment sandbox, test credentials or mock gateway is included in this repository.", to: "/resources/sandbox" },
  { icon: Mail, title: "Talk to us", desc: "Email tranzactraai@gmail.com for integration support.", to: "/contact" },
];

export default function Developers() {
  return (
    <>
      <PageHeader title="Developers" subtitle="Provider adapters, secure payment APIs and SDKs are backend implementation work; this repository contains only the frontend." />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
          The endpoint and request below are illustrative—not a published API contract. There are no live payment endpoints, provider connectors, credentials, SDK packages or sandbox services in this project.
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <Link to={c.to} className="group block h-full card card-hover p-7">
                <IconBox icon={c.icon} tone={(["teal", "emerald", "pink"] as const)[i]} />
                <h3 className="mt-5 font-display font-semibold text-lg">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-sub">{c.desc}</p>
                <span className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold ${["text-teal-600", "text-emerald-600", "text-pink-600"][i]}`}>Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <Eyebrow>Quickstart</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Plan a provider integration</h2>
          <p className="mt-4 text-lg text-sub">A production request should declare its currency, merchant market and method. Provider selection and support must be configured server-side.</p>
          <ul className="mt-8 space-y-4">
            {([[Code2, "Provider-specific adapters and stable API contracts"], [Webhook, "Signed, idempotent event delivery"], [Terminal, "Sandbox, replay and support tooling"]] as const).map(([Ic, t]) => (
              <li key={t} className="flex items-center gap-3 text-fg/80"><span className="grid place-items-center w-9 h-9 rounded-lg bg-teal-50 text-teal-500 ring-1 ring-teal-200"><Ic className="w-4 h-4" /></span>{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/resources/api-reference" className="group inline-flex items-center gap-2 px-2 py-2.5 text-sm font-semibold text-teal-600 hover:text-pink-600">Browse API reference <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></Link>
          </div>
        </Reveal>
        <Reveal delay={120} className="rounded-2xl bg-charcoal shadow-2xl shadow-black/20 border border-black overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-ink">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-muted">create-payment.sh</span>
          </div>
          <pre className="p-5 text-[13px] leading-relaxed text-white/90 overflow-x-auto"><code>{code}</code></pre>
        </Reveal>
      </section>
      {/* SDK status */}
      <section className="wash-sage border-y border-line py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl"><Eyebrow>SDK availability</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">No SDK packages are published here</h2><p className="mt-3 text-lg text-sub">Package names are intentionally omitted until real libraries are implemented, released and documented.</p></Reveal>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {([["Node.js", "Not published", "node"], ["Python", "Not published", "python"], ["Java", "Not published", "java"], ["Go", "Not published", "go"], ["PHP", "Not published", "php"], [".NET", "Not published", "dotnet"], ["Android", "Not published", "android"], ["iOS", "Not published", "apple"], ["React Native", "Not published", "react"], ["Flutter", "Not published", "flutter"]] as const).map(([n, c, logo], i) => (
              <Reveal key={n} delay={(i % 5) * 50}>
                <div className="group relative h-full overflow-hidden card card-hover p-4" style={{ ["--b" as string]: `#${brandHex(logo)}` }}>
                  <span className="absolute inset-x-0 top-0 h-1 bg-[var(--b)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--b)_10%,white)] ring-1 ring-[color-mix(in_srgb,var(--b)_20%,white)]"><BrandLogo name={logo} className="w-5 h-5" /></span>
                    <p className="font-semibold text-sm">{n}</p>
                  </div>
                  <p className="mt-3 font-mono text-[11px] text-sub truncate">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* API principles */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl"><Eyebrow>API design</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Built the way developers expect</h2></Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <SimpleCard icon={RotateCcw} tone="slate" title="Idempotency" desc="Backend APIs should define idempotency scopes and provider-aware retry behavior." />
            <SimpleCard icon={Bell} tone="teal" delay={80} title="Signed webhooks" desc="A production event service must sign, retry and deduplicate notifications." />
            <SimpleCard icon={GitPullRequest} tone="emerald" delay={160} title="API contracts" desc="Versioned request and response schemas need to be defined and tested." />
            <SimpleCard icon={Gauge} tone="amber" title="Rate limits" desc="Set limits based on tenant, provider agreements and operational capacity." />
            <SimpleCard icon={Shield} tone="pink" delay={80} title="Scoped credentials" desc="Store provider secrets server-side and restrict their access and rotation." />
            <SimpleCard icon={Boxes} tone="slate" delay={160} title="Sandbox" desc="Use real provider test environments; no mock payment service is included here." />
          </div>
        </div>
      </section>

      {/* Changelog + support */}
      <section className="wash-peach border-y border-line py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-10">
          <div>
            <Reveal><Eyebrow>Release notes</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl tracking-tight">No product changelog available</h2><p className="mt-4 text-sub">This repository does not include published API releases, SDKs or payment-service updates.</p></Reveal>
          </div>
          <div>
            <Reveal><Eyebrow>Operations</Eyebrow><h2 className="mt-5 font-display font-extrabold text-3xl tracking-tight">Operational services required</h2></Reveal>
            <div className="mt-8 space-y-4">
              {([[MessagesSquare, "Integration design", "Document gateway-specific behavior and certification needs.", "/resources/documentation", "pink"], [Pulse, "System status", "No live service-status feed is connected.", "/resources/status", "emerald"], [LifeBuoy, "Integration support", "Discuss provider and market requirements.", "/contact", "red"]] as const).map(([Ic, t, d, to, tone]) => (
                <Link key={t} to={to} className="group flex items-center gap-4 card card-hover p-5">
                  <span className={`grid place-items-center w-11 h-11 rounded-xl ${toneSoft[tone]} ${toneText[tone]}`}><Ic className="w-5 h-5" /></span>
                  <div className="flex-1"><p className="font-semibold">{t}</p><p className="text-sm text-sub">{d}</p></div>
                  <ArrowRight className="w-4 h-4 text-sub group-hover:text-fg group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection className="" title="Developer FAQs" faqs={[
        { q: "Is there a live sandbox?", a: "No sandbox or test payment service is implemented in this repository." },
        { q: "Are webhooks available?", a: "No webhook processor is included here. A production backend must define signatures, retries, deduplication and event contracts." },
        { q: "Are the API examples live?", a: "No. They illustrate a global request shape and must not be treated as an implemented API contract." },
      ]} />
    </>
  );
}
