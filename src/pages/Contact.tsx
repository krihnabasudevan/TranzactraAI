import { Briefcase, Headphones, Handshake, Newspaper } from "lucide-react";
import { toneSoft, toneText } from "../components/ui";
import { FaqSection } from "../components/sections";
import { useState, type FormEvent } from "react";
import { Mail, Clock, MapPin, ArrowRight } from "lucide-react";
import { PageHeader, Reveal } from "../components/ui";
import { products } from "../data/products";
import { TEAM_EMAIL } from "../components/Assistant";

export default function Contact() {
  const [mailPrepared, setMailPrepared] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\nCompany: ${f.get("company")}\nPhone: ${f.get("phone")}\nInterested in: ${f.get("product")}\n\n${f.get("message")}`);
    window.location.href = `mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(`TranzactraAI enquiry — ${f.get("company")}`)}&body=${body}`;
    setMailPrepared(true);
  };

  return (
    <>
      <PageHeader eyebrow="Contact us" title="Let's talk payments" subtitle="Ask about provider coverage, regional requirements or integration planning." />
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <Reveal className="space-y-5">
          {([[Mail, "Email", TEAM_EMAIL, `mailto:${TEAM_EMAIL}`, "bg-teal-600"], [Clock, "24/7 Support", "Always Available", "Round-the-clock assistance", "bg-emerald-600"], [MapPin, "Office", "Noida, Uttar Pradesh, India", undefined, "bg-pink-600"]] as const).map(([Ic, l, v, href, bg]) => (
            <a key={l} href={href} className="group flex gap-4 card p-6 hover:border-teal-300">
              <span className={`grid place-items-center w-11 h-11 shrink-0 rounded-xl text-white ${bg}`}><Ic className="w-5 h-5" /></span>
              <div><p className="text-sm text-sub">{l}</p><p className="font-semibold group-hover:text-teal-600 transition-colors">{v}</p></div>
            </a>
          ))}
          <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50 via-white to-teal-50 p-6">
            <p className="font-semibold">Need quick answers?</p>
            <p className="mt-1 text-sm text-sub">Use the help assistant for general information. Provider availability and payment support must be confirmed with our team.</p>
          </div>
        </Reveal>
        <Reveal delay={120} className="card p-6 sm:p-10">
          {mailPrepared ? (
            <div className="py-16 text-center">
              <Mail className="mx-auto w-14 h-14 text-teal-500" />
              <h3 className="mt-5 font-display font-extrabold text-2xl">Check your email application</h3>
              <p className="mt-2 text-sub">Your email application should open with the message prepared. Review and send it there; this site does not send or track your email.</p>
              <button onClick={() => setMailPrepared(false)} className="mt-6 text-sm font-semibold text-teal-500 hover:underline">Prepare another message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5">
              <label className="block"><span className="text-sm font-medium text-fg/80">Full name</span><input name="name" required className="input mt-1.5" placeholder="Alex Morgan" /></label>
              <label className="block"><span className="text-sm font-medium text-fg/80">Work email</span><input name="email" required type="email" className="input mt-1.5" placeholder="alex@example.com" /></label>
              <label className="block"><span className="text-sm font-medium text-fg/80">Company</span><input name="company" required className="input mt-1.5" placeholder="Company name" /></label>
              <label className="block"><span className="text-sm font-medium text-fg/80">Phone</span><input name="phone" type="tel" className="input mt-1.5" placeholder="Include country code" /></label>
              <label className="block sm:col-span-2"><span className="text-sm font-medium text-fg/80">Interested in</span>
                <select name="product" className="input mt-1.5">{products.map((p) => <option key={p.slug}>{p.name}</option>)}<option>Something else</option></select>
              </label>
              <label className="block sm:col-span-2"><span className="text-sm font-medium text-fg/80">Message</span><textarea name="message" rows={4} className="input mt-1.5 resize-none" placeholder="Tell us about your payment volumes and goals…" /></label>
              <button className="sm:col-span-2 group inline-flex justify-center items-center gap-2 rounded-xl btn-grad py-3.5 font-semibold text-white shadow-lg shadow-pink-500/30  transition-colors">
                Send message <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </Reveal>
      </section>
      {/* Departments */}
      <section className="wash-sunrise border-y border-line py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal><h2 className="font-display font-extrabold text-3xl tracking-tight">Contact details</h2><p className="mt-2 text-sub">Choose the relevant topic when you get in touch.</p></Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {([[Briefcase, "Commercial", "sales@tranzactra.ai", "Discuss service scope and requirements", "slate"], [Headphones, "Integration", "support@tranzactra.ai", "Provider and market implementation questions", "teal"], [Handshake, "Partnerships", "partners@tranzactra.ai", "Provider and technology integration discussions", "emerald"], [Newspaper, "Press", "press@tranzactra.ai", "Media and brand enquiries", "amber"]] as const).map(([Ic, t, e, d, tone], i) => (
              <Reveal key={t} delay={i * 70}>
                <a href={`mailto:${e}`} className="group block h-full card card-hover p-6">
                  <span className={`grid place-items-center w-11 h-11 rounded-xl ${toneSoft[tone]} ${toneText[tone]}`}><Ic className="w-5 h-5" /></span>
                  <p className="mt-5 font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-sub">{d}</p>
                  <p className={`mt-4 text-sm font-medium ${toneText[tone]} break-all`}>{e}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection className="" title="Before you reach out" faqs={[
        { q: "How do I confirm supported markets?", a: "Payment method, provider and settlement coverage must be confirmed for each merchant and jurisdiction." },
        { q: "Is there a sandbox or free trial?", a: "No sandbox or test payment service is included in this repository." },
        { q: "Can you advise on integration scope?", a: "Contact the team to discuss provider adapters, market requirements and backend implementation needs." },
      ]} />
    </>
  );
}
