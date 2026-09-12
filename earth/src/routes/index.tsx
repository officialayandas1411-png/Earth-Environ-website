import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Fan,
  Gauge,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Wrench,
  Zap,
} from "lucide-react";
import { type FormEvent } from "react";

import chillerImage from "@/assets/industrial-chiller-clay.png";
import logoAsset from "@/assets/earth-environ-logo.png.asset.json";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Industrial Chiller AMC & Repair | Earth Environ System" },
      {
        name: "description",
        content: "Industrial chiller AMC, repair, overhauling and all-brand HVAC support for factories, hospitals, hotels and offices across India.",
      },
      { property: "og:title", content: "Earth Environ System — Industrial HVAC Care" },
      {
        property: "og:description",
        content: "Reliable chiller AMC, repair, overhauling and energy optimization across India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HVACBusiness",
          name: "Earth Environ System",
          email: "earthenvsystem@gmail.com",
          areaServed: "IN",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Baksara, Howrah",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: ClipboardCheck, title: "Chiller AMC", copy: "Planned annual maintenance for reliable performance, fewer breakdowns and longer equipment life.", tone: "bg-mint/55" },
  { icon: Zap, title: "Rapid Repair", copy: "Responsive fault diagnosis and repair focused on restoring cooling with minimum disruption.", tone: "bg-butter/65" },
  { icon: RefreshCw, title: "Chiller Overhauling", copy: "Thorough inspection, cleaning and rebuilding of critical components to restore system performance.", tone: "bg-peach/55" },
  { icon: Fan, title: "All-Brand HVAC", copy: "Service support for industrial chillers, AHUs, VRF systems and central air-conditioning equipment.", tone: "bg-primary/10" },
];

const audiences = [
  { icon: Factory, label: "Factories" },
  { icon: HeartPulse, label: "Hospitals" },
  { icon: Building2, label: "Hotels" },
  { icon: Gauge, label: "Corporate buildings" },
];

function HomePage() {
  function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`HVAC enquiry from ${String(form.get("name") || "website visitor")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone")}\n\nMessage:\n${form.get("message")}`,
    );
    window.location.href = `mailto:earthenvsystem@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-background/90 px-4 py-3 backdrop-blur-md sm:px-5 sm:py-4">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between rounded-[28px] bg-card/90 px-4 py-3 shadow-clay-small sm:px-5">
          <a href="#top" className="flex min-w-0 items-center" aria-label="Earth Environ System home">
            <img src={logoAsset.url} alt="Earth Environ System logo" className="h-12 w-auto sm:h-14" />
          </a>
          <div className="hidden items-center gap-1 md:flex">
            <a href="#about" className="rounded-full px-4 py-2 text-sm font-bold text-brand-deep transition-colors hover:bg-secondary/50">About</a>
            <a href="#services" className="rounded-full px-4 py-2 text-sm font-bold text-brand-deep transition-colors hover:bg-secondary/50">Services</a>
            <a href="#promise" className="rounded-full px-4 py-2 text-sm font-bold text-brand-deep transition-colors hover:bg-accent/50">Why us</a>
            <a href="#contact" className="rounded-full px-4 py-2 text-sm font-bold text-brand-deep transition-colors hover:bg-peach/40">Contact</a>
          </div>
          <Button asChild variant="clay" size="default" className="hidden sm:inline-flex">
            <a href="#contact">Get a quote</a>
          </Button>
          <a href="#contact" className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-clay-button sm:hidden" aria-label="Open contact section"><Menu className="size-5" /></a>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:pt-12">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/55 px-4 py-2 text-xs font-bold uppercase text-brand-deep shadow-clay-small">
                <Snowflake className="size-4" /> Industrial chiller experts
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] text-brand-deep sm:text-5xl lg:text-6xl">Cool, reliable HVAC care for every critical space.</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">AMC, rapid repair and complete overhauling for factories, hospitals, hotels and corporate buildings across India.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="clay" size="clay"><a href="#contact">Book a site visit <ArrowRight /></a></Button>
                <Button asChild variant="soft" size="clay"><a href="#services">Explore services</a></Button>
              </div>
              <div className="mt-9 grid grid-cols-3 gap-3">
                <div><p className="font-display text-3xl font-semibold text-primary">Zero</p><p className="text-sm font-bold text-slate">downtime focus</p></div>
                <div><p className="font-display text-3xl font-semibold text-primary">30%</p><p className="text-sm font-bold text-slate">energy saving goal</p></div>
                <div><p className="font-display text-3xl font-semibold text-primary">All</p><p className="text-sm font-bold text-slate">brand support</p></div>
              </div>
            </div>
            <div className="relative rounded-[34px] bg-card p-4 shadow-clay">
              <img src={chillerImage} alt="Industrial HVAC chiller unit" width={1024} height={1024} className="aspect-square w-full rounded-[26px] object-cover" fetchPriority="high" />
              <div className="absolute -bottom-5 left-4 rounded-2xl bg-accent px-5 py-3 shadow-clay-small sm:-left-5">
                <p className="text-[10px] font-bold uppercase text-brand-deep/70">Service coverage</p>
                <p className="font-display text-lg font-semibold text-brand-deep">PAN India</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 bg-card/45 py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[.85fr_1.15fr] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase text-primary">About Earth Environ</p>
              <h2 className="mt-3 text-3xl font-semibold text-brand-deep md:text-4xl">Local expertise. Serious cooling reliability.</h2>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-foreground/80">Based in Baksara, Howrah, Earth Environ System supports demanding HVAC environments across India. Our mission is simple: protect your operations with responsive service, careful workmanship and smarter energy use.</p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {audiences.map(({ icon: Icon, label }) => <div key={label} className="rounded-2xl bg-background p-4 text-center shadow-clay-small"><Icon className="mx-auto size-6 text-primary" /><p className="mt-2 text-sm font-bold text-brand-deep">{label}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div><p className="text-xs font-bold uppercase text-primary">What we do</p><h2 className="mt-2 text-3xl font-semibold text-brand-deep md:text-4xl">End-to-end cooling, all brands.</h2></div>
            <span className="hidden text-sm font-bold text-slate md:block">Industrial · Commercial · Institutional</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, copy, tone }) => (
              <article key={title} className={`rounded-[26px] p-6 shadow-clay-small transition-transform duration-300 hover:-translate-y-1 ${tone}`}>
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-card text-brand-deep shadow-clay-small"><Icon className="size-6" /></div>
                <h3 className="text-xl font-semibold text-brand-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="promise" className="mx-auto max-w-6xl scroll-mt-28 px-5 pb-16">
          <div className="grid gap-10 rounded-[34px] bg-brand-deep p-8 text-primary-foreground shadow-clay md:grid-cols-2 md:p-12">
            <div><p className="text-xs font-bold uppercase text-mint">Why choose us</p><h2 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">Cooling that protects your operation.</h2><p className="mt-4 max-w-md leading-relaxed text-mint/90">From isolated equipment faults to full chiller plant care, our service approach puts continuity, efficiency and clear communication first.</p></div>
            <div className="grid content-center gap-4">
              {[{ icon: ShieldCheck, title: "Zero downtime focus", copy: "Maintenance planned around the continuity of your operation." }, { icon: Gauge, title: "Energy-conscious service", copy: "Optimization focused on cutting avoidable HVAC power use by up to 30%." }, { icon: Wrench, title: "Multi-brand capability", copy: "One dependable service partner across your HVAC equipment." }, { icon: ClipboardCheck, title: "Clear service reporting", copy: "Straightforward observations and recommended next actions." }].map(({ icon: Icon, title, copy }) => (
                <div key={title} className="flex items-center gap-4 rounded-2xl bg-card/10 p-4 shadow-clay-small"><div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mint text-brand-deep"><Icon className="size-6" /></div><div><h3 className="text-base font-semibold">{title}</h3><p className="text-sm text-mint/80">{copy}</p></div></div>
              ))}
            </div>
          </div>
        </section>


        <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
          <div className="rounded-[34px] bg-card p-7 shadow-clay md:p-12">
            <div className="grid gap-10 md:grid-cols-2">
              <div><p className="text-xs font-bold uppercase text-primary">Let's talk</p><h2 className="mt-3 text-3xl font-semibold text-brand-deep md:text-4xl">Tell us about your system.</h2><p className="mt-4 max-w-md leading-relaxed text-slate">Share your site, equipment and service requirement. Your email app will open with the enquiry ready to send.</p>
                <div className="mt-7 space-y-3 text-sm font-bold text-brand-deep"><a className="flex items-center gap-3 hover:text-primary" href="mailto:earthenvsystem@gmail.com"><Mail className="size-5 text-primary" /> earthenvsystem@gmail.com</a><p className="flex items-center gap-3"><MapPin className="size-5 text-primary" /> Baksara, Howrah, West Bengal, India</p><p className="flex items-center gap-3 text-slate"><CheckCircle2 className="size-5 text-primary" /> Phone number available on request</p></div>
                <iframe title="Map showing Baksara, Howrah" src="https://www.google.com/maps?q=Baksara%2C%20Howrah%2C%20West%20Bengal%2C%20India&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-7 aspect-[16/9] w-full rounded-2xl border-0 shadow-clay-small" />
              </div>
              <form onSubmit={sendEnquiry} className="grid content-start gap-4 rounded-[26px] bg-background p-5 shadow-clay-small sm:p-6">
                <label className="text-sm font-bold text-brand-deep">Name<input required name="name" autoComplete="name" className="mt-2 w-full rounded-2xl border-0 bg-card px-4 py-3 text-foreground shadow-clay-small outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" /></label>
                <label className="text-sm font-bold text-brand-deep">Email<input required name="email" type="email" autoComplete="email" className="mt-2 w-full rounded-2xl border-0 bg-card px-4 py-3 text-foreground shadow-clay-small outline-none focus:ring-2 focus:ring-primary" placeholder="you@company.com" /></label>
                <label className="text-sm font-bold text-brand-deep">Phone<input required name="phone" type="tel" autoComplete="tel" className="mt-2 w-full rounded-2xl border-0 bg-card px-4 py-3 text-foreground shadow-clay-small outline-none focus:ring-2 focus:ring-primary" placeholder="Your contact number" /></label>
                <label className="text-sm font-bold text-brand-deep">Message<textarea required name="message" rows={4} className="mt-2 w-full resize-none rounded-2xl border-0 bg-card px-4 py-3 text-foreground shadow-clay-small outline-none focus:ring-2 focus:ring-primary" placeholder="Equipment type, brand and issue" /></label>
                <Button type="submit" variant="clay" size="clay" className="mt-1 w-full">Send enquiry <ArrowRight /></Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-deep px-5 py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 sm:flex-row sm:items-end"><div><p className="font-display text-xl font-semibold">Earth Environ System</p><p className="mt-2 text-sm text-mint/80">Industrial chiller and HVAC service · Baksara, Howrah</p></div><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold"><a href="#about" className="hover:text-mint">About</a><a href="#services" className="hover:text-mint">Services</a><a href="#promise" className="hover:text-mint">Why us</a><a href="#contact" className="hover:text-mint">Contact</a></div><p className="text-xs text-mint/70">© 2026 Earth Environ System</p></div>
      </footer>
    </div>
  );
}