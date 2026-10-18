import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Rocket, Menu, X, Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin, type LucideIcon } from "lucide-react";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/mentorship", label: "Mentorship" },
  { to: "/funding", label: "Funding" },
  { to: "/services", label: "Services" },
  { to: "/success-stories", label: "Stories" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-primary">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-primary-foreground"><Rocket className="h-5 w-5" /></span>
      Startup Hub India
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary" activeProps={{ className: "text-primary bg-secondary" }}>{l.label}</Link>
          ))}
          <BtnLink to="/apply" className="ml-2">Apply Now</BtnLink>
        </nav>
        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t px-4 py-3 lg:hidden">
          {[...navLinks, { to: "/apply", label: "Apply for Incubation" } as const].map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

type To = (typeof navLinks)[number]["to"] | "/apply";
export function BtnLink({ to, children, variant = "primary", className = "" }: { to: To; children: ReactNode; variant?: "primary" | "outline" | "light"; className?: string }) {
  const v = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border-2 border-primary text-primary hover:bg-secondary",
    light: "bg-background text-primary hover:bg-secondary",
  }[variant];
  return <Link to={to} className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${v} ${className}`}>{children}</Link>;
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-hero border-b">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-extrabold text-primary md:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function FeatureCard({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-card transition-transform hover:-translate-y-1">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-secondary text-primary"><Icon className="h-6 w-6" /></span>
      <h3 className="mt-4 text-lg font-bold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
      {children}
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-4 py-16 ${className}`}>{children}</section>;
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <Section>
      <div className="bg-navy rounded-2xl px-6 py-12 text-center text-primary-foreground">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl opacity-85">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <BtnLink to="/apply" variant="light">Apply for Incubation</BtnLink>
          <Link to="/contact" className="inline-flex items-center rounded-lg border-2 border-primary-foreground/60 px-5 py-2.5 text-sm font-semibold hover:bg-primary-foreground/10">Talk to Us</Link>
        </div>
      </div>
    </Section>
  );
}

export function SiteFooter() {
  const socials = [Facebook, Instagram, Linkedin, Twitter, Youtube];
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-bold">Startup Hub India</p>
          <p className="mt-3 max-w-sm text-sm opacity-80">Helping students and early-stage founders across India turn ideas into real businesses.</p>
          <div className="mt-5 flex gap-3">
            {socials.map((S, i) => (
              <a key={i} href="#" aria-label="Social media (placeholder)" className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20"><S className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Quick Links</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm opacity-80 md:grid-cols-1">
            {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="hover:underline">{l.label}</Link></li>)}
            <li><Link to="/apply" className="hover:underline">Apply</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Contact (placeholder)</p>
          <ul className="mt-3 space-y-3 text-sm opacity-80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> [Your centre address], India</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> [email@example.com]</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> [+91 XXXXX XXXXX]</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-70">© 2026 Startup Hub India · College practical project. Demo forms do not send data to any organisation.</p>
    </footer>
  );
}

export function seo(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Startup Hub India` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Startup Hub India` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
