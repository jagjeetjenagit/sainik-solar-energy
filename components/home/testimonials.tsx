import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";

/* Placeholder testimonials — replace with real customer reviews */
const testimonials = [
  {
    name: "Ramesh Gupta",
    area: "Chakeri, Kanpur",
    quote:
      "3kW on-grid system lagwaya — bijli bill ₹3,800 se seedha ₹200 par aa gaya. Captain sahab ki team ne subsidy ka pura paperwork bhi karwa diya.",
  },
  {
    name: "Sunita Verma",
    area: "Mangla Vihar, Kanpur",
    quote:
      "Installation ekdum professional thi — time par aaye, time par khatam kiya. Fauji discipline sach mein dikhti hai kaam mein.",
  },
  {
    name: "Arvind Singh",
    area: "Kanpur Nagar",
    quote:
      "Farm ke liye solar water pump liya. Diesel ka kharcha zero ho gaya. Service call par turant response milta hai.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Hamare Customers Kya Kehte Hain"
          subtitle="Kanpur ke gharon aur farms par Sainik Solar ka bharosa."
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem
              key={t.name}
              className="flex h-full flex-col rounded-xl border bg-card p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-accent" aria-hidden="true" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-navy/85">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between border-t pt-4">
                <div>
                  <p className="text-sm font-bold text-navy">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.area}</p>
                </div>
                <div
                  className="flex gap-0.5"
                  aria-label="5 out of 5 stars"
                  role="img"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
