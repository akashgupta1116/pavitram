"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name; also shown as the heading unless `hideHeader` is set. */
  title: string;
  side?: "left" | "right" | "top";
  hideHeader?: boolean;
  className?: string;
  children: ReactNode;
}

const sideClasses = {
  right:
    "inset-y-0 right-0 left-auto h-dvh max-h-dvh w-full max-w-md open:animate-slide-in-right",
  left: "inset-y-0 left-0 right-auto h-dvh max-h-dvh w-full max-w-sm open:animate-slide-in-left",
  top: "inset-x-0 top-0 bottom-auto h-auto max-h-[90dvh] w-full max-w-none open:animate-slide-in-top",
} as const;

/**
 * A modal panel built on the native <dialog> element, which gives us a focus
 * trap, Escape-to-close, inert background and top-layer stacking for free.
 */
export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  hideHeader = false,
  className,
  children,
}: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // Clicks on the backdrop land on the <dialog> element itself.
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={cn(
        "fixed m-0 overflow-hidden border-0 bg-cream p-0 text-charcoal shadow-lift backdrop:bg-charcoal/45 open:flex",
        sideClasses[side],
        className,
      )}
    >
      <div className="flex min-h-0 w-full flex-1 flex-col">
        {hideHeader ? (
          <h2 id={titleId} className="sr-only">
            {title}
          </h2>
        ) : (
          <div className="flex items-center justify-between border-b border-sand/70 px-5 py-4">
            <h2 id={titleId} className="text-2xl">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title.toLowerCase()}`}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-earth transition-colors hover:bg-ivory"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
        {children}
      </div>
    </dialog>
  );
}
