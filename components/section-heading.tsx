import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <FadeIn className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-sm font-bold uppercase tracking-[0.2em]",
            light ? "text-accent" : "text-primary-light"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-balance text-3xl font-bold sm:text-4xl",
          light ? "text-cream" : "text-navy"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-balance text-base leading-relaxed",
            light ? "text-cream/75" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mx-auto mt-5 h-1 w-16 rounded-full",
          light ? "bg-accent" : "bg-accent"
        )}
      />
    </FadeIn>
  );
}
