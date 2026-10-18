import { createFileRoute } from "@tanstack/react-router";
import { Building2, Network, Scale, Search, FileText } from "lucide-react";
import { CtaBand, FeatureCard, PageHero, Section, seo } from "@/components/site";

export const Route = createFileRoute("/services")({
  head: () => seo("Services", "Coworking space, networking, legal and financial guidance, market research and business plans."),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything a young startup needs" text="Practical support so you can focus on building your product and serving customers." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={Building2} title="Coworking Space" text="Desks, meeting rooms, Wi-Fi and a friendly place to work with other founders." />
          <FeatureCard icon={Network} title="Networking" text="Meetups, founder circles and industry events to grow your contacts." />
          <FeatureCard icon={Scale} title="Legal & Financial Guidance" text="Basics of company registration, GST, contracts, accounts and compliance." />
          <FeatureCard icon={Search} title="Market Research" text="Learn who your customers are, study competitors and size your market." />
          <FeatureCard icon={FileText} title="Business Plan Development" text="Write a clear business plan that you can share with partners and investors." />
        </div>
      </Section>
      <CtaBand title="Use our services" text="Selected startups get access to all services during incubation." />
    </>
  );
}
