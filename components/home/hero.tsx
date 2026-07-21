"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Medal, PhoneCall, ShieldCheck, Sun } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-dark bg-grid-green text-cream">
      {/* Gold glow behind the portrait */}
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[560px] w-[560px] rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container grid items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:py-0">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:py-24"
        >
          <Badge variant="light" className="mb-5">
            <Medal className="text-accent" />
            Ex-Army Owned • Fauji Discipline, Solar Precision
          </Badge>

          <h1 className="text-balance font-hindi text-4xl font-bold leading-tight sm:text-5xl">
            सौर ऊर्जा अपनाएँ,
            <span className="mt-1 block text-accent">बेहतर भविष्य बनाएं</span>
          </h1>
          <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-cream/80 sm:text-lg">
            Kanpur&apos;s trusted solar company, led by{" "}
            <strong className="text-cream">Captain Vijay Kumar (Retd.)</strong>.
            Rooftop solar, water pumps, EV chargers — installed with military
            discipline. Ek baar invest,{" "}
            <span className="font-semibold text-accent">
              25 saal tak peace of mind.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/calculator">
              <Button variant="gold" size="lg">
                <Sun />
                Calculate Your Savings
              </Button>
            </Link>
            <a href={site.phoneHref}>
              <Button variant="outline-light" size="lg">
                <PhoneCall />
                {site.phone}
              </Button>
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-cream/75">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-accent" />
              Govt. Subsidy Assistance
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-accent" />
              25-Year Panel Warranty
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-accent" />
              Free Site Survey
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm lg:self-end"
        >
          <div className="relative overflow-hidden rounded-t-[10rem] border-4 border-accent/70 border-b-0">
            <Image
              src="/images/captain-vijay-hero.jpg"
              alt="Captain Vijay Kumar, founder of Sainik Solar Energy, in front of solar panels"
              width={476}
              height={675}
              priority
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-dark via-primary-dark/70 to-transparent px-6 pb-5 pt-16 text-center">
              <p className="text-lg font-bold text-accent">
                Captain Vijay Kumar
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-cream/80">
                Founder • Indian Army Veteran
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
