"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  Calculator,
  Landmark,
  MessageCircle,
  PiggyBank,
  Sun,
} from "lucide-react";
import { site, subsidyExample } from "@/lib/site";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CalculatorClient() {
  const [billInput, setBillInput] = useState("4000");

  const bill = Math.max(0, Number(billInput) || 0);
  const results = useMemo(() => {
    const annual = bill * 12;
    const savings25 = annual * 25;
    /* Rough sizing: ~₹1,300 of monthly bill per kW of rooftop solar */
    const recommendedKw = bill > 0 ? Math.max(1, Math.round(bill / 1300)) : 0;
    const paybackYears =
      annual > 0 ? subsidyExample.finalPrice / annual : 0;
    return { annual, savings25, recommendedKw, paybackYears };
  }, [bill]);

  const waMessage = `Namaste! Mera monthly bijli bill ${formatINR(
    bill
  )} hai. Calculator ke hisaab se 25 saal mein ${formatINR(
    results.savings25
  )} ki bachat ho sakti hai. Mujhe solar installation ka quote chahiye.`;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <Card className="lg:sticky lg:top-24">
        <CardContent className="p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-lg bg-secondary p-2.5 text-primary">
              <Calculator className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-bold text-navy">
              Apna Monthly Bill Daalein
            </h2>
          </div>

          <Label htmlFor="bill">Monthly Electricity Bill (₹)</Label>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">
              ₹
            </span>
            <Input
              id="bill"
              type="number"
              inputMode="numeric"
              min={0}
              step={100}
              value={billInput}
              onChange={(e) => setBillInput(e.target.value)}
              className="pl-8 text-lg font-semibold"
              aria-describedby="bill-hint"
            />
          </div>
          <p id="bill-hint" className="mt-2 text-xs text-muted-foreground">
            जैसे: ₹2,000 • ₹4,000 • ₹8,000
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[2000, 4000, 6000, 10000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setBillInput(String(v))}
                className="rounded-full border border-primary/25 bg-secondary/60 px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                ₹{v.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <motion.div
          key={results.savings25}
          initial={{ opacity: 0.5, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl bg-primary-dark bg-grid-green p-8 text-center text-cream"
        >
          <p className="font-hindi text-sm font-semibold uppercase tracking-wider text-cream/70">
            25 साल में आपकी बचत
          </p>
          <p className="mt-3 text-4xl font-extrabold text-accent sm:text-5xl">
            {formatINR(results.savings25)}
          </p>
          <p className="mt-3 font-hindi text-sm text-cream/70">
            {formatINR(bill)} × 12 महीने × 25 साल — आज की बचत, कल का सुरक्षित
            भविष्य!
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5 text-center">
              <PiggyBank className="mx-auto h-6 w-6 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">
                Annual Savings
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                {formatINR(results.annual)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 text-center">
              <Sun className="mx-auto h-6 w-6 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">
                Suggested System*
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                ~{results.recommendedKw} kW
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 text-center">
              <BadgeIndianRupee className="mx-auto h-6 w-6 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">
                Payback (3kW example)
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                {results.paybackYears > 0
                  ? `~${results.paybackYears.toFixed(1)} saal`
                  : "—"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-xl border-2 border-accent/50 bg-accent/10 p-6">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
            <Landmark className="h-4 w-4" />
            Govt. Subsidy Breakdown — {subsidyExample.systemKw}kW On-Grid
            Example
          </p>
          <div className="mt-4 grid gap-3 text-center sm:grid-cols-3">
            <div className="rounded-lg bg-card p-4">
              <p className="text-xs text-muted-foreground">On-Grid Rate</p>
              <p className="text-lg font-bold text-navy line-through decoration-navy/40">
                {formatINR(subsidyExample.ongridRate)}
              </p>
            </div>
            <div className="rounded-lg bg-card p-4">
              <p className="text-xs text-muted-foreground">Govt. Subsidy</p>
              <p className="text-lg font-bold text-primary">
                − {formatINR(subsidyExample.subsidy)}
              </p>
            </div>
            <div className="rounded-lg bg-primary p-4 text-primary-foreground">
              <p className="text-xs opacity-80">आपका खर्च (Best Price)</p>
              <p className="text-xl font-extrabold text-accent">
                {formatINR(subsidyExample.finalPrice)}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            *Estimates only. Actual system size, price, subsidy aur savings
            aapki chhat, load aur bijli rate par depend karte hain. Exact quote
            ke liye free site survey book karein.
          </p>
        </div>

        <a
          href={site.whatsappMessage(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Button variant="whatsapp" size="lg" className="w-full">
            <MessageCircle />
            WhatsApp Par Quote Lein — Free Site Survey
          </Button>
        </a>
      </div>
    </div>
  );
}
