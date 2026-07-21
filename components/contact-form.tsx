"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name")?.toString().trim() ?? "";
    const phone = data.get("phone")?.toString().trim() ?? "";
    const service = data.get("service")?.toString() ?? "";
    const message = data.get("message")?.toString().trim() ?? "";

    const text = [
      `Namaste! Website se enquiry:`,
      `Naam: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(site.whatsappMessage(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">
            Naam <span className="text-red-600">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Aapka naam"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number <span className="text-red-600">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+\s-]{10,15}"
            placeholder="10-digit mobile number"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Kaunsi Service Chahiye?</Label>
        <select
          id="service"
          name="service"
          defaultValue="On Grid Setup"
          className="flex h-11 w-full rounded-lg border border-input bg-card px-3.5 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title} — {s.titleHi}
            </option>
          ))}
          <option value="Other / General Enquiry">
            Other / General Enquiry
          </option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Monthly bill, chhat ka size, ya koi bhi sawaal likhein…"
        />
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full">
        <Send />
        Send via WhatsApp
      </Button>

      {sent && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg bg-secondary p-3.5 text-sm font-medium text-primary"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          WhatsApp khul gaya hai — message send kar dijiye, hum jaldi reply
          karenge!
        </p>
      )}
    </form>
  );
}
