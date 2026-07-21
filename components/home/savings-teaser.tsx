import Link from "next/link";
import { ArrowRight, Calculator, Landmark } from "lucide-react";
import { subsidyExample } from "@/lib/site";
import { formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";

const steps = [
  { label: "Monthly Bill", value: "₹4,000", note: "मान लीजिए" },
  { label: "Annual Bill", value: "₹48,000", note: "× 12 months" },
  { label: "25 Years", value: "₹12,00,000+", note: "× 25 saal" },
];

export function SavingsTeaser() {
  return (
    <section className="bg-primary-dark bg-grid-green py-20 text-cream">
      <div className="container">
        <SectionHeading
          light
          eyebrow="25 साल में Solar कितना पैसा बचा सकता है?"
          title="₹12,00,000+ ki Bachat — Sirf Ek Baar Invest Karke"
          subtitle="आज की बचत, कल का सुरक्षित भविष्य। Simple hisaab dekhiye:"
        />

        <Stagger className="mx-auto mt-12 flex max-w-4xl flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          {steps.map((s, i) => (
            <StaggerItem
              key={s.label}
              className="flex flex-1 items-center gap-4 sm:flex-col sm:gap-0"
            >
              <div className="flex-1 rounded-xl border border-cream/15 bg-cream/5 p-5 text-center sm:w-full">
                <p className="text-xs font-medium uppercase tracking-wider text-cream/60">
                  {s.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold text-accent">
                  {s.value}
                </p>
                <p className="mt-1 font-hindi text-xs text-cream/60">{s.note}</p>
              </div>
              {i < steps.length - 1 && (
                <span
                  className="text-2xl font-bold text-accent sm:mt-2 sm:rotate-90"
                  aria-hidden="true"
                >
                  ×
                </span>
              )}
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn delay={0.2} className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-xl border-2 border-accent/60 bg-accent/10 p-6">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
              <Landmark className="h-4 w-4" />
              Government Subsidy Example — {subsidyExample.systemKw}kW On-Grid
            </p>
            <div className="mt-4 grid gap-4 text-center sm:grid-cols-3">
              <div>
                <p className="text-xs text-cream/60">On-Grid Rate</p>
                <p className="text-xl font-bold line-through decoration-cream/50">
                  {formatINR(subsidyExample.ongridRate)}
                </p>
              </div>
              <div>
                <p className="text-xs text-cream/60">Govt. Subsidy</p>
                <p className="text-xl font-bold text-accent">
                  − {formatINR(subsidyExample.subsidy)}
                </p>
              </div>
              <div>
                <p className="text-xs text-cream/60">
                  आपका खर्च (Final Price)
                </p>
                <p className="text-2xl font-extrabold text-accent">
                  {formatINR(subsidyExample.finalPrice)}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 text-center">
          <Link href="/calculator">
            <Button variant="gold" size="lg">
              <Calculator />
              Apni Bachat Calculate Karein
              <ArrowRight />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
