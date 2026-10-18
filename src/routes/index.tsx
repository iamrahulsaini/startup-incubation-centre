import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Users, IndianRupee, Building2, CheckCircle2 } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { BtnLink, CtaBand, FeatureCard, Section } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Startup Hub India – Startup Incubation Centre" },
      { name: "description", content: "Training, mentorship, funding guidance and workspace for aspiring Indian entrepreneurs and student founders." },
      { property: "og:title", content: "Startup Hub India – Startup Incubation Centre" },
      { property: "og:description", content: "Turn your idea into a startup with training, mentors and funding guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [["6 months", "Incubation program"], ["40+", "Expert mentors"], ["12", "Workshops a year"], ["24×7", "Coworking access"]];

function Index() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">🇮🇳 For students & early-stage founders</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-primary md:text-6xl">Turn your idea into a <span className="text-accent">real startup</span></h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">Startup Hub India gives you training, expert mentors, workspace and funding guidance — everything you need to build your business, step by step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BtnLink to="/programs" variant="outline">Explore Programs</BtnLink>
              <BtnLink to="/apply">Apply for Incubation <ArrowRight className="h-4 w-4" /></BtnLink>
            </div>
            <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
              {["No prior business experience needed", "Open to college students and young founders"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" />{t}</li>
              ))}
            </ul>
          </div>
          <img src={hero} alt="Young Indian founders working together" width={1280} height={960} className="w-full rounded-2xl" />
        </div>
      </section>
      <div className="mx-auto -mt-8 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l} className="rounded-xl border bg-card p-5 text-center shadow-card">
            <p className="font-display text-2xl font-bold text-primary">{n}</p>
            <p className="text-xs text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <Section>
        <h2 className="text-center text-3xl font-bold text-primary">How we help you grow</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={GraduationCap} title="Programs" text="Hands-on training and workshops on business basics and innovation." />
          <FeatureCard icon={Users} title="Mentorship" text="One-on-one guidance from experienced founders and industry experts." />
          <FeatureCard icon={IndianRupee} title="Funding Guidance" text="Help with seed funding, investors and government startup schemes." />
          <FeatureCard icon={Building2} title="Services" text="Coworking space, legal help, market research and networking." />
        </div>
      </Section>
      <CtaBand title="Ready to start your journey?" text="Applications are open for the next incubation batch. Tell us about your idea today." />
    </>
  );
}
