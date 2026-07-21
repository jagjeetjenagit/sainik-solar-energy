import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Sun } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Gallery — Hamare Solar Installations",
  description:
    "Sainik Solar Energy ke installations ki jhalak — rooftop solar, water pumps aur EV chargers across Kanpur Nagar.",
};

/* Placeholder slots — replace src with real installation photos in /public/images */
const placeholders = [
  "3kW Rooftop — Chakeri",
  "5kW Rooftop — Mangla Vihar",
  "Solar Water Pump — Farm",
  "Hybrid Setup — Kanpur Nagar",
  "Solar Street Lights — Colony",
  "EV Charger — Residence",
  "Off-Grid Setup — Village",
  "10kW Commercial — Kanpur",
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-primary-dark bg-grid-green py-14 text-cream">
        <div className="container text-center">
          <h1 className="text-balance text-4xl font-bold sm:text-5xl">
            Installation <span className="text-accent">Gallery</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-cream/80">
            Hamara kaam hi hamari pehchaan — Kanpur ke gharon, farms aur
            businesses par Sainik Solar.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container">
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Real brand posters first */}
            <StaggerItem className="sm:col-span-2">
              <figure className="overflow-hidden rounded-xl border shadow-sm">
                <Image
                  src="/images/poster-main.jpg"
                  alt="Sainik Solar Energy poster — Captain Vijay Kumar with services and contact details"
                  width={1536}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </figure>
            </StaggerItem>
            {placeholders.slice(0, 2).map((label) => (
              <StaggerItem key={label}>
                <PlaceholderTile label={label} />
              </StaggerItem>
            ))}
            {placeholders.slice(2).map((label) => (
              <StaggerItem key={label}>
                <PlaceholderTile label={label} />
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            <Camera className="mr-1.5 inline h-4 w-4" />
            Naye installation photos jald hi aa rahe hain — humse WhatsApp par
            latest kaam ki photos maang sakte hain.
          </p>
        </div>
      </section>
      <ContactCta />
    </>
  );
}

function PlaceholderTile({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-primary/25 bg-secondary/50 p-6 text-center">
      <span className="rounded-full bg-card p-3.5 text-primary shadow-sm">
        <Sun className="h-6 w-6" />
      </span>
      <p className="text-sm font-semibold text-navy">{label}</p>
      <p className="text-xs text-muted-foreground">Photo coming soon</p>
    </div>
  );
}
