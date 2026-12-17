import { ArrowRight, Globe2, GitBranch, Layers, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, SimpleCard, Reveal, Eyebrow } from "../components/ui";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About TranzactraAI"
        title="Payment orchestration across providers and markets"
        subtitle="TranzactraAI is positioned around a global orchestration model: provider connections, market-aware payment methods, multi-currency transaction context and configurable risk policies."
      />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <Eyebrow>Platform direction</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">One orchestration layer, regional execution</h2>
          <p className="mt-5 text-lg text-sub leading-relaxed">
            A global payment platform must account for local methods, provider-specific lifecycles, currencies, settlement terms and regulations. UPI remains an India-specific option alongside cards, bank payments, wallets and other regional methods.
          </p>
        </Reveal>
        <Reveal delay={120} className="grid sm:grid-cols-2 gap-4">
          <SimpleCard icon={GitBranch} title="Provider-neutral" desc="Gateway connections must be implemented and verified per provider." />
          <SimpleCard icon={Globe2} delay={80} title="Market-aware" desc="Country and method availability must be explicit, not assumed." />
          <SimpleCard icon={Layers} delay={160} title="Multi-currency" desc="Keep transaction, presentment and settlement currencies distinct." />
          <SimpleCard icon={ShieldCheck} delay={240} title="Risk-conscious" desc="Use configurable, auditable rules; do not imply an unimplemented AI model." />
        </Reveal>
      </section>
      <section className="wash-peach border-y border-line py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Current repository scope</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Frontend prototype, not a payment processor</h2>
            <p className="mt-4 text-lg text-sub leading-relaxed">
              This codebase contains a React/Vite website only. It has no backend, payment or gateway adapters, transaction database, admin or merchant application, settlement pipeline, or executable Risk Engine. The method and architecture pages describe intended system boundaries; they are not evidence of live service availability.
            </p>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <SimpleCard icon={GitBranch} title="Gateway adapters" desc="Implement provider credentials, methods, lifecycle mapping and safe retries." />
            <SimpleCard icon={Layers} delay={80} title="Payment services" desc="Build payin, payout, refund, wallet and transaction-state services." />
            <SimpleCard icon={Globe2} delay={160} title="Global operations" desc="Add country, currency, FX, settlement, reporting and merchant onboarding." />
            <SimpleCard icon={ShieldCheck} delay={240} title="Risk Engine" desc="Add rule storage, evaluation, reason codes, monitoring and audit controls." />
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <Reveal>
          <Eyebrow>Regional rollout</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-3xl md:text-4xl tracking-tight">Make market coverage explicit</h2>
          <p className="mt-4 text-lg text-sub">Every launch needs verified provider contracts, country-specific method and currency availability, local compliance review, and tested settlement and refund paths.</p>
        </Reveal>
        <Link to="/platform" className="group mt-8 inline-flex items-center gap-2 font-semibold text-teal-600 hover:text-pink-600">
          Review the architecture plan <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </section>
    </>
  );
}
