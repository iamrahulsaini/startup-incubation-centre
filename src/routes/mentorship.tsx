import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Megaphone, Cpu, Package } from "lucide-react";
import { CtaBand, FeatureCard, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/mentorship")({
  head: () => seo("Mentorship", "Experts help founders with business planning, marketing, technology and product development."),
  component: Mentorship,
});

function Mentorship() {
  return (
    <>
      <PageHero eyebrow="Mentorship" title="Learn from people who have done it" text="Every incubated startup is matched with mentors. They meet you regularly, answer your questions and help you avoid common mistakes." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={ClipboardList} title="Business Planning" text="Set clear goals, plan costs and build a simple, realistic business model." />
          <FeatureCard icon={Megaphone} title="Marketing" text="Understand your customers, build a brand and reach people online and offline." />
          <FeatureCard icon={Cpu} title="Technology" text="Pick the right tools, build your app or website and keep it secure." />
          <FeatureCard icon={Package} title="Product Development" text="Turn feedback into a better product and launch it step by step." />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-6 rounded-2xl border bg-muted p-8 md:grid-cols-3">
          {[["Weekly", "1-on-1 mentor sessions"], ["Monthly", "Expert office hours"], ["Anytime", "Founder community chat"]].map(([a, b]) => (
            <div key={a} className="text-center"><p className="font-display text-2xl font-bold text-primary">{a}</p><p className="text-sm text-muted-foreground">{b}</p></div>
          ))}
        </div>
      </Section>
      <CtaBand title="Get a mentor" text="Apply for incubation to be matched with the right experts." />
    </>
  );
}
