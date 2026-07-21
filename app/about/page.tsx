import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  HeartHandshake,
  Medal,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "About — Captain Vijay Kumar, Indian Army Veteran",
  description:
    "Sainik Solar Energy is founded by Captain Vijay Kumar, an Indian Army veteran bringing fauji discipline and integrity to solar installation in Kanpur Nagar.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Imaandari (Integrity)",
    text: "Transparent pricing, genuine components, and honest advice — even if it means recommending a smaller system.",
  },
  {
    icon: Target,
    title: "Anushasan (Discipline)",
    text: "Surveys on time, installation on schedule, service calls answered. Army training does not fade.",
  },
  {
    icon: HeartHandshake,
    title: "Seva (Service)",
    text: "After serving the nation, now serving Kanpur — helping families cut bills and breathe cleaner air.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary-dark bg-grid-green py-16 text-cream">
        <div className="container grid items-center gap-10 lg:grid-cols-[1fr_0.55fr]">
          <FadeIn>
            <Badge variant="light" className="mb-5">
              <Medal className="text-accent" />
              Indian Army Veteran
            </Badge>
            <h1 className="text-balance text-4xl font-bold sm:text-5xl">
              Captain <span className="text-accent">Vijay Kumar</span>
            </h1>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-cream/70">
              Founder, Sainik Solar Energy
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-cream/85">
              <p>
                After years of disciplined service in the Indian Army, Captain
                Vijay Kumar returned home to Kanpur with a new mission:{" "}
                <strong className="text-cream">
                  bringing clean, affordable solar power to every ghar and
                  every khet.
                </strong>
              </p>
              <p>
                The name says it all —{" "}
                <span className="font-hindi text-accent">सैनिक</span> (Sainik,
                a soldier). The same values that guide a soldier — imaandari,
                anushasan, seva — guide every installation we do. Jab ek fauji
                vaada karta hai, toh nibhata hai.
              </p>
              <p className="font-hindi text-accent">
                सैनिक का वादा, गुणवत्ता और सेवा हमारे साथ।
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-2xl border-4 border-accent/70 shadow-xl">
              <Image
                src="/images/captain-vijay-suit.jpg"
                alt="Captain Vijay Kumar, founder of Sainik Solar Energy"
                width={285}
                height={415}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Our Mission"
            title="Har Ghar Roshan, Har Bill Kam"
            subtitle="हमारा लक्ष्य: कानपुर के हर घर और खेत तक भरोसेमंद सौर ऊर्जा पहुँचाना — quality installation, sahi daam, aur lifetime support ke saath."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <StaggerItem
                key={v.title}
                className="rounded-xl border bg-card p-7 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 inline-flex rounded-full bg-secondary p-4 text-primary">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-navy">{v.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {v.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="container">
          <Stagger className="grid gap-8 text-center sm:grid-cols-3">
            {[
              { icon: Award, stat: "Govt. Subsidy", label: "Assistance with complete PM Surya Ghar paperwork" },
              { icon: Users, stat: "Kanpur Nagar", label: "Local team — service call par turant response" },
              { icon: ShieldCheck, stat: "25 Saal", label: "Panel performance warranty on quality systems" },
            ].map((s) => (
              <StaggerItem key={s.stat}>
                <s.icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 text-2xl font-extrabold text-navy">
                  {s.stat}
                </p>
                <p className="mx-auto mt-1.5 max-w-[240px] text-sm text-muted-foreground">
                  {s.label}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn className="mt-12 text-center">
            <Link href="/contact">
              <Button variant="gold" size="lg">
                Captain Vijay Se Baat Karein
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
