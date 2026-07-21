import Image from "next/image";
import {
  CheckCircle2,
  Leaf,
  PiggyBank,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Sainik ka Vaada",
    text: "An Indian Army veteran's word is his bond — honest pricing, quality material, no shortcuts.",
  },
  {
    icon: PiggyBank,
    title: "बिजली बिल में भारी बचत",
    text: "Har mahine hazaron rupaye bachayein — solar pays for itself, phir sab profit.",
  },
  {
    icon: TrendingUp,
    title: "बढ़ती महंगाई से सुरक्षा",
    text: "Bijli rates har saal badhte hain. Solar lagwao, rate lock karo — 25 saal tak.",
  },
  {
    icon: Leaf,
    title: "पर्यावरण के लिए बेहतर",
    text: "Clean energy, green energy — aane wali peedhi ke liye better tomorrow.",
  },
];

const checklist = [
  "GOVT. Subsidy Available",
  "High Quality Solar System",
  "Expert Installation",
  "Best After Sales Support",
];

export function WhyChooseUs() {
  return (
    <section className="bg-card py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Why Sainik Solar"
          title="Fauji Bharosa, Solar Expertise"
          subtitle="आज invest करें, कल की चिंता छोड़ें!"
        />
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <Stagger className="grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <StaggerItem
                key={r.title}
                className="rounded-xl border bg-background p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-lg bg-secondary p-3 text-primary">
                  <r.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-navy">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {r.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeIn className="relative">
            <div className="overflow-hidden rounded-2xl border shadow-md">
              <Image
                src="/images/poster-savings.jpg"
                alt="Sainik Solar Energy savings poster — 25 saal mein ₹12,00,000+ ki bachat"
                width={1024}
                height={1536}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-navy"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
