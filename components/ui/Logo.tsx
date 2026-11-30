import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Use the light variant on dark backgrounds. */
  inverse?: boolean;
}

export function Logo({ className, inverse = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={cn("size-7", inverse ? "text-sand" : "text-sage-deep")}
      >
        {/* A simple lotus mark */}
        <g fill="currentColor">
          <path d="M16 5c3.2 3.6 4.4 7.6 0 13-4.4-5.4-3.2-9.4 0-13Z" />
          <path d="M8.2 10.5c4 .3 7 2.6 7.8 7.5-4.8 1-8.9-1.6-7.8-7.5Z" opacity=".75" />
          <path d="M23.8 10.5c-4 .3-7 2.6-7.8 7.5 4.8 1 8.9-1.6 7.8-7.5Z" opacity=".75" />
          <path d="M4 17.5c4.2-.8 8 .6 12 5.5-5 3-10.6 1.4-12-5.5Z" opacity=".5" />
          <path d="M28 17.5c-4.2-.8-8 .6-12 5.5 5 3 10.6 1.4 12-5.5Z" opacity=".5" />
        </g>
      </svg>
      <span
        className={cn(
          "font-serif text-[1.65rem] font-semibold leading-none tracking-[0.2em]",
          inverse ? "text-cream" : "text-earth",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
