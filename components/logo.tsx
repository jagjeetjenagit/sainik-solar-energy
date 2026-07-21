import { cn } from "@/lib/utils";

/* Shield + sun + panel mark, echoing the poster logo */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-10", className)}
    >
      <path
        d="M24 2 42 8v14c0 11.5-7.7 19.7-18 24C13.7 41.7 6 33.5 6 22V8l18-6Z"
        fill="#0d4d2c"
      />
      <path
        d="M24 5.2 39 10.2v11.8c0 9.7-6.4 16.7-15 20.6-8.6-3.9-15-10.9-15-20.6V10.2l15-5Z"
        fill="#fdfaf1"
      />
      <circle cx="24" cy="17" r="6" fill="#f5c518" />
      <g stroke="#f5c518" strokeWidth="1.8" strokeLinecap="round">
        <path d="M24 7.5v2.2M24 24.3v2.2M14.5 17h2.2M31.3 17h2.2M17.3 10.3l1.6 1.6M29.1 22.1l1.6 1.6M30.7 10.3l-1.6 1.6M18.9 22.1l-1.6 1.6" />
      </g>
      <g>
        <rect x="14" y="26.5" width="20" height="11" rx="1.5" fill="#0d4d2c" />
        <path
          d="M14 30.2h20M14 33.8h20M20.7 26.5v11M27.3 26.5v11"
          stroke="#fdfaf1"
          strokeWidth="1.1"
        />
      </g>
    </svg>
  );
}

export function LogoLockup({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-10 w-10" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-wide",
            light ? "text-cream" : "text-primary"
          )}
        >
          SAINIK
        </span>
        <span
          className={cn(
            "text-[0.68rem] font-semibold tracking-[0.18em]",
            light ? "text-accent" : "text-navy/80"
          )}
        >
          SOLAR ENERGY
        </span>
      </span>
    </span>
  );
}
