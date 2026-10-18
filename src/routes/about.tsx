import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb, Target, Handshake, TrendingUp } from "lucide-react";
import { CtaBand, FeatureCard, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Learn what a startup incubation centre is and how Startup Hub India supports entrepreneurs."),
  component: About,
});

const steps = ["Share your idea", "Get selected", "Learn & build", "Meet mentors", "Pitch & grow"];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="What is a startup incubation centre?" text="An incubation centre is a place that helps new businesses grow. It gives founders support, guidance and resources in the early stage, when a startup needs help the most." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={Target} title="Our Mission" text="To help young Indians build strong, useful businesses that create jobs and solve local problems." />
          <FeatureCard icon={Lightbulb} title="Idea to Product" text="We help you test your idea, build a first version and find your first customers." />
          <FeatureCard icon={Handshake} title="Strong Network" text="Connect with mentors, fellow founders, colleges and industry partners." />
          <FeatureCard icon={TrendingUp} title="Steady Growth" text="Learn to plan, measure progress and get ready for funding." />
        </div>
      </Section>
      <Section className="pt-0">
        <h2 className="text-center text-3xl font-bold text-primary">Your incubation journey</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s} className="rounded-xl border bg-card p-5 text-center">
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-navy font-bold text-primary-foreground">{i + 1}</span>
              <p className="mt-3 font-semibold text-primary">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand title="Have an idea?" text="We would love to help you take the first step." />
    </>
  );
}
