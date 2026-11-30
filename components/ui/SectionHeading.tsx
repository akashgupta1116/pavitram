import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  id?: string;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center";
  /** Use on dark backgrounds. */
  tone?: "default" | "inverse";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  title,
  id,
  eyebrow,
  description,
  align = "center",
  tone = "default",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const inverse = tone === "inverse";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-xs font-medium uppercase tracking-[0.24em]",
            inverse ? "text-sand" : "text-sage-deep",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "text-4xl leading-[1.1] tracking-tight sm:text-5xl",
          inverse && "text-cream",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            inverse ? "text-ivory/80" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
