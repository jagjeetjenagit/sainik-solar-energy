import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Solar Services — On Grid, Off Grid, Hybrid, EV Charger & More",
  description:
    "Complete solar setup solutions in Kanpur: on-grid, off-grid & hybrid systems, solar water pumps & heaters, street lights, fencing, EV chargers, batteries, inverters and AMC.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary-dark bg-grid-green py-16 text-cream">
        <div className="container text-center">
          <h1 className="text-balance text-4xl font-bold sm:text-5xl">
            Complete Setup <span className="text-accent">Solution</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-cream/80">
            Ghar ho, farm ho ya business — Sainik Solar Energy ke paas har
            zaroorat ka solar solution hai. Design, installation, subsidy
            paperwork aur lifetime service — sab ek hi jagah.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <article
                  id={s.slug}
                  className="group flex h-full scroll-mt-24 flex-col rounded-xl border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="mb-5 inline-flex w-fit rounded-xl bg-secondary p-4 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <h2 className="text-lg font-bold text-navy">{s.title}</h2>
                  <p className="mt-0.5 font-hindi text-sm text-primary">
                    {s.titleHi}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <a
                    href={site.whatsappMessage(
                      `Namaste! Mujhe "${s.title}" ke baare mein jaankari chahiye.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5"
                  >
                    <Button variant="outline" size="sm" className="w-full">
                      <MessageCircle />
                      Enquire on WhatsApp
                    </Button>
                  </a>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-4">
        <div className="container">
          <SectionHeading
            eyebrow="Not sure what you need?"
            title="Free Site Survey Book Karein"
            subtitle="Hamari team aapki chhat, load aur bill dekh kar sahi system suggest karegi — bilkul free."
          />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
