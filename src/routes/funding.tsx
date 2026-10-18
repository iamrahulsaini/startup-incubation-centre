import { createFileRoute } from "@tanstack/react-router";
import { Sprout, Users, Landmark, Presentation, Info } from "lucide-react";
import { CtaBand, FeatureCard, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/funding")({
  head: () => seo("Funding Opportunities", "Seed funding, investor connections, government startup schemes and pitch preparation."),
  component: Funding,
});

function Funding() {
  return (
    <>
      <PageHero eyebrow="Funding" title="Find the money to grow" text="We guide you through the different ways to fund your startup and help you get ready to ask for it." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={Sprout} title="Seed Funding" text="Small early grants or investments to build your first product and test the market." />
          <FeatureCard icon={Users} title="Investor Connections" text="Meet angel investors and early-stage funds through events and Demo Day." />
          <FeatureCard icon={Landmark} title="Government Schemes" text="Help to understand and apply for schemes like Startup India and state startup policies." />
          <FeatureCard icon={Presentation} title="Pitch Preparation" text="Build a clear pitch deck and practise presenting with mentor feedback." />
        </div>
        <div className="mt-10 flex gap-3 rounded-xl border-2 border-accent bg-secondary p-5 text-sm text-primary">
          <Info className="h-5 w-5 shrink-0" />
          <p><strong>Please note:</strong> Funding is not guaranteed. All funding is subject to eligibility, review and approval by the funding body, investor or government agency.</p>
        </div>
      </Section>
      <CtaBand title="Get funding-ready" text="Join the program and prepare a strong pitch." />
    </>
  );
}
