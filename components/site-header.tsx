"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { LogoLockup } from "@/components/logo";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/calculator", label: "Savings Calculator" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle patriotic cue */}
      <div className="tricolor-rule h-[3px]" aria-hidden="true" />
      <div className="border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="container flex h-[70px] items-center justify-between">
          <Link href="/" aria-label="Sainik Solar Energy — Home">
            <LogoLockup />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-primary",
                  pathname === link.href
                    ? "text-primary font-semibold"
                    : "text-navy/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
            <Link href="/contact">
              <Button variant="gold" size="sm">
                Free Site Visit
              </Button>
            </Link>
          </div>

          <button
            className="rounded-md p-2 text-primary lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav
            className="border-t bg-background lg:hidden"
            aria-label="Mobile"
          >
            <div className="container flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-base font-medium",
                    pathname === link.href
                      ? "bg-secondary text-primary"
                      : "text-navy/80"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={site.phoneHref}
                className="mt-2 flex items-center gap-2 px-3 text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
