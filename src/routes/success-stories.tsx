import { createFileRoute } from "@tanstack/react-router";
import { Leaf, HeartPulse, GraduationCap, Quote } from "lucide-react";
import { CtaBand, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/success-stories")({
  head: () => seo("Success Stories", "Illustrative examples of how startups can grow through incubation."),
  component: Stories,
});

const stories = [
  { icon: Leaf, name: "GreenKisan (example)", city: "Nashik, Maharashtra", sector: "AgriTech", text: "A student team builds a simple app that tells farmers the best time to sell crops. With mentor help, they test it with 200 farmers in local villages." },
  { icon: HeartPulse, name: "SehatSetu (example)", city: "Jaipur, Rajasthan", sector: "HealthTech", text: "Two founders create a booking tool for small clinics. Through pitch practice, they prepare to apply for a government startup grant." },
  { icon: GraduationCap, name: "PadhaiPal (example)", city: "Kochi, Kerala", sector: "EdTech", text: "A recent graduate starts regional-language video lessons. Market research helps her find her first paying schools." },
];

function Stories() {
  return (
    <>
      <PageHero eyebrow="Success Stories" title="What incubation can make possible" text="These stories show the kind of journeys founders go through in an incubation program." />
      <Section>
        <p className="mx-auto mb-10 max-w-2xl rounded-lg bg-secondary px-4 py-3 text-center text-sm font-medium text-primary">Illustrative examples only. These are fictional startups created for this demo and are not real or verified companies.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <article key={s.name} className="relative rounded-xl border bg-card p-6 shadow-card">
              <span className="absolute right-4 top-4 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Illustrative</span>
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-primary-foreground"><s.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-bold text-primary">{s.name}</h3>
              <p className="text-xs font-semibold text-accent">{s.sector} · {s.city}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground"><Quote className="mr-1 inline h-4 w-4 text-accent" />{s.text}</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand title="Write your own story" text="Apply today and start building." />
    </>
  );
}
