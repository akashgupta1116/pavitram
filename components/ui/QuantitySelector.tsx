import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  /** Name of the product, used in screen reader labels. */
  label: string;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  onDecrement,
  onIncrement,
  label,
  min = 1,
  max = 99,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const button = cn(
    "inline-flex items-center justify-center text-earth transition-colors hover:bg-ivory disabled:opacity-40 disabled:hover:bg-transparent",
    size === "md" ? "size-11" : "size-9",
  );
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className={cn(
        "inline-flex items-center rounded-md border border-sand bg-cream",
        className,
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
        className={cn(button, "rounded-l-md")}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span
        aria-live="polite"
        className={cn(
          "text-center text-sm font-medium tabular-nums",
          size === "md" ? "w-10" : "w-8",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
        className={cn(button, "rounded-r-md")}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
