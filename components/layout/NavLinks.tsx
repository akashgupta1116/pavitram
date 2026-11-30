"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
  className?: string;
}

export function NavLinks({ orientation = "horizontal", onNavigate, className }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        orientation === "horizontal" ? "flex items-center gap-8" : "flex flex-col",
        className,
      )}
    >
      {navLinks.map((link) => {
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "transition-colors",
                orientation === "horizontal"
                  ? "relative py-2 text-sm tracking-wide after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-earth after:transition-transform after:duration-300 hover:text-earth hover:after:scale-x-100"
                  : "block border-b border-sand/60 py-4 font-serif text-3xl",
                isActive
                  ? "text-earth after:scale-x-100"
                  : orientation === "horizontal"
                    ? "text-charcoal/80"
                    : "text-charcoal",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
