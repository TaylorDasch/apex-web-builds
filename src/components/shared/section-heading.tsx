import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  heading: React.ReactNode;
  subheading?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  badge,
  heading,
  subheading,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      {badge && (
        <span className="mb-3 inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-emerald">
          {badge}
        </span>
      )}
      <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-4 text-lg text-text-muted">{subheading}</p>
      )}
    </div>
  );
}
