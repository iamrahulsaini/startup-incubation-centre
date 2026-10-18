import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Briefcase, Lightbulb, Rocket, Clock } from "lucide-react";
import { CtaBand, FeatureCard, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/programs")({
  head: () => seo("Programs", "Startup training, business development, innovation workshops and entrepreneurship programs."),
  component: Programs,
});

const programs = [
  { icon: BookOpen, title: "Startup Training", text: "Learn the basics: finding a problem, understanding customers, pricing and building a simple product.", time: "8 weeks · Weekend batches" },
  { icon: Briefcase, title: "Business Development", text: "Build sales skills, find partners and plan how your business will make money.", time: "6 weeks · Evening sessions" },
  { icon: Lightbulb, title: "Innovation Workshops", text: "Fun, practical sessions on design thinking, rapid prototyping and new technology.", time: "1-day workshops · Monthly" },
  { icon: Rocket, title: "Entrepreneurship Program", text: "Our full 6-month incubation with mentoring, workspace and a final Demo Day.", time: "6 months · Selected startups" },
];

function Programs() {
  return (
    <>
      <PageHero eyebrow="Programs" title="Learn, build and launch" text="Choose a program that fits your stage — whether you only have an idea or already have a first product." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((p) => (
            <FeatureCard key={p.title} icon={p.icon} title={p.title} text={p.text}>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary"><Clock className="h-3.5 w-3.5" />{p.time}</p>
            </FeatureCard>
          ))}
        </div>
      </Section>
      <CtaBand title="Join the next batch" text="Fill a short application form and our team will review it." />
    </>
  );
}
