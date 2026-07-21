import { BadgeIndianRupee, Landmark, Medal, Wrench } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";

const badges = [
  {
    icon: Medal,
    title: "Ex-Army Leadership",
    text: "फौजी अनुशासन — installation done right, first time.",
  },
  {
    icon: Landmark,
    title: "Govt. Subsidy Available",
    text: "PM Surya Ghar subsidy tak ₹1,08,000 — hum paperwork sambhalte hain.",
  },
  {
    icon: BadgeIndianRupee,
    title: "₹12 Lakh+ Savings",
    text: "25 saal mein bijli bill se ₹12,00,000+ ki bachat.",
  },
  {
    icon: Wrench,
    title: "Service Hamesha",
    text: "AMC, panel cleaning aur quick repair — best after-sales support.",
  },
];

export function TrustBadges() {
  return (
    <section className="border-b bg-card">
      <Stagger className="container grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((b) => (
          <StaggerItem key={b.title} className="flex items-start gap-4">
            <div className="rounded-lg bg-secondary p-3 text-primary">
              <b.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy">{b.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {b.text}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
