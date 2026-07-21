import type { Metadata } from "next";
import { CalculatorClient } from "@/components/calculator-client";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Solar Savings Calculator — 25 Saal Ki Bachat Calculate Karein",
  description:
    "Apna monthly bijli bill daalein aur dekhein solar se 25 saal mein kitni bachat hogi. Govt. subsidy breakdown ke saath — ₹1,08,000 tak subsidy on-grid solar par.",
};

export default function CalculatorPage() {
  return (
    <>
      <section className="bg-primary-dark bg-grid-green py-14 text-cream">
        <div className="container text-center">
          <h1 className="text-balance font-hindi text-4xl font-bold sm:text-5xl">
            25 साल में Solar{" "}
            <span className="text-accent">कितना पैसा बचा सकता है?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-cream/80">
            Sirf apna monthly bill daaliye — poori bachat ka hisaab turant
            saamne.
          </p>
        </div>
      </section>
      <section className="py-14">
        <div className="container">
          <CalculatorClient />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
