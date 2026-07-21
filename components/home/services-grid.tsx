import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";

export function ServicesGrid() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Complete Setup Solution"
          title="Har Solar Zaroorat, Ek Hi Jagah"
          subtitle="On-grid se lekar EV charger tak — Sainik Solar Energy provides end-to-end design, installation and maintenance."
        />
        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <span className="rounded-full bg-secondary p-3.5 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <s.icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold leading-snug text-navy">
                  {s.title}
                </span>
                <span className="font-hindi text-xs text-muted-foreground">
                  {s.titleHi}
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center">
          <Link href="/services">
            <Button size="lg">
              Explore All Services
              <ArrowRight />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
