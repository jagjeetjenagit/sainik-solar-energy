import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { LogoMark } from "@/components/logo";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21.9v-8h2.7l.5-3.2h-3.2V8.6c0-.9.4-1.7 1.8-1.7h1.5V4.2s-1.3-.2-2.6-.2c-2.6 0-4.3 1.6-4.3 4.4v2.3H7v3.2h2.9v8a10 10 0 0 0 3.6 0Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary-dark text-cream">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-11 w-11" />
            <div className="leading-none">
              <p className="text-lg font-extrabold tracking-wide">SAINIK</p>
              <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-accent">
                SOLAR ENERGY
              </p>
            </div>
          </div>
          <p className="mt-4 font-hindi text-sm leading-relaxed text-cream/80">
            {site.tagline}
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm text-cream/70">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            Ex-Army owned &amp; operated — Captain Vijay Kumar
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-cream/10 p-2.5 transition-colors hover:bg-accent hover:text-primary-dark"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full bg-cream/10 p-2.5 transition-colors hover:bg-accent hover:text-primary-dark"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="rounded-full bg-cream/10 p-2.5 transition-colors hover:bg-accent hover:text-primary-dark"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/calculator", label: "Savings Calculator" },
              { href: "/about", label: "About Captain Vijay" },
              { href: "/gallery", label: "Gallery" },
              { href: "/contact", label: "Contact Us" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-cream/75 transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
            Our Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-cream/75 transition-colors hover:text-accent"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="font-semibold text-accent hover:underline"
              >
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
            Contact
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-cream/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={site.phoneHref} className="hover:text-accent">
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}, Kanpur Nagar. All rights
            reserved.
          </p>
          <p className="font-hindi">सैनिक का वादा, गुणवत्ता और सेवा हमारे साथ</p>
        </div>
      </div>
      <div className="tricolor-rule h-[3px]" aria-hidden="true" />
    </footer>
  );
}
