import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { FadeIn } from "@/components/motion";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact — Free Site Survey Book Karein",
  description:
    "Sainik Solar Energy se sampark karein: +91 9045592545. 4-A, Mangla Vihar-2, Tiranga Chauraha, Chakeri, Kanpur Nagar. Free solar site survey available.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary-dark bg-grid-green py-14 text-cream">
        <div className="container text-center">
          <h1 className="text-balance text-4xl font-bold sm:text-5xl">
            Contact <span className="text-accent">Karein</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-cream/80">
            Sawaal ho ya survey book karna ho — call, WhatsApp ya form, jo
            aasaan lage.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <Card>
              <CardContent className="p-7">
                <h2 className="mb-6 text-xl font-bold text-navy">
                  Enquiry Form
                </h2>
                <ContactForm />
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-6">
            <Card>
              <CardContent className="space-y-5 p-7">
                <div className="flex items-start gap-4">
                  <span className="rounded-lg bg-secondary p-3 text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Phone / WhatsApp</h3>
                    <a
                      href={site.phoneHref}
                      className="mt-1 block text-sm text-primary hover:underline"
                    >
                      {site.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="rounded-lg bg-secondary p-3 text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {site.address}
                    </p>
                    <a
                      href={site.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="rounded-lg bg-secondary p-3 text-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">Timing</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Mon–Sun: 9:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="overflow-hidden rounded-xl border shadow-sm">
              <iframe
                src={site.mapsEmbed}
                title="Sainik Solar Energy — Tiranga Chauraha, Chakeri, Kanpur Nagar"
                className="h-[320px] w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
