import Link from "next/link";
import { MessageCircle, PhoneCall } from "lucide-react";
import { site } from "@/lib/site";
import { FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";

export function ContactCta() {
  return (
    <section className="bg-primary py-16 text-cream">
      <FadeIn className="container text-center">
        <h2 className="text-balance font-hindi text-3xl font-bold sm:text-4xl">
          अभी समय है बचत शुरू करने का!
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-cream/80">
          Free site survey book karein — Captain Vijay ki team aapke ghar aakar
          best solar solution suggest karegi. No charge, no pressure.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={site.whatsappMessage(
              "Namaste! Mujhe free solar site survey book karna hai."
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="whatsapp" size="lg">
              <MessageCircle />
              WhatsApp Karein
            </Button>
          </a>
          <a href={site.phoneHref}>
            <Button variant="gold" size="lg">
              <PhoneCall />
              {site.phone}
            </Button>
          </a>
          <Link href="/contact">
            <Button variant="outline-light" size="lg">
              Contact Form
            </Button>
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
