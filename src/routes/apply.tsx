import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, seo } from "@/components/site";
import { DemoForm, applySchema } from "@/components/demo-form";

export const Route = createFileRoute("/apply")({
  head: () => seo("Apply for Incubation", "Simple application form for aspiring entrepreneurs and student founders."),
  component: Apply,
});

function Apply() {
  return (
    <>
      <PageHero eyebrow="Apply" title="Apply for incubation" text="It takes about 3 minutes. Tell us who you are and what problem you want to solve." />
      <Section className="max-w-2xl">
        <DemoForm
          schema={applySchema}
          submitLabel="Submit Application"
          successTitle="Application submitted (demo)!"
          fields={[
            { name: "name", label: "Full Name", placeholder: "Your full name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            { name: "city", label: "City / State", placeholder: "e.g. Pune, Maharashtra" },
            { name: "stage", label: "Current Stage", type: "select", options: ["Just an idea", "Building a prototype", "Have first customers", "Growing revenue"] },
            { name: "startup", label: "Startup Name or Idea Title", placeholder: "e.g. GreenKisan" },
            { name: "problem", label: "What problem are you solving?", type: "textarea", placeholder: "Describe the problem and your solution…" },
          ]}
        />
      </Section>
    </>
  );
}
