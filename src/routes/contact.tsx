import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero, Section, seo } from "@/components/site";
import { DemoForm, contactSchema } from "@/components/demo-form";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Get in touch with Startup Hub India about your startup idea."),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your idea" text="Have a question or a startup idea? Send us a message." />
      <Section className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          {[[MapPin, "Address", "[Your centre address], India"], [Mail, "Email", "[email@example.com]"], [Phone, "Phone", "[+91 XXXXX XXXXX]"]].map(([I, t, v]) => {
            const Icon = I as typeof Mail;
            return (
              <div key={t as string} className="flex gap-4 rounded-xl border bg-card p-5">
                <Icon className="h-6 w-6 text-accent" />
                <div><p className="font-semibold text-primary">{t as string}</p><p className="text-sm text-muted-foreground">{v as string}</p></div>
              </div>
            );
          })}
          <p className="text-xs text-muted-foreground">Contact details above are placeholders for this demo.</p>
        </div>
        <div className="md:col-span-3">
          <DemoForm
            schema={contactSchema}
            submitLabel="Send Message"
            successTitle="Thank you! Your message was received (demo)."
            fields={[
              { name: "name", label: "Name", placeholder: "Your full name" },
              { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
              { name: "idea", label: "Startup Idea", placeholder: "e.g. App for local farmers" },
              { name: "message", label: "Message", type: "textarea", placeholder: "Tell us more…" },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
