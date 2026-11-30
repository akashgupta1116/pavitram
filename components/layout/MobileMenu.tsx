"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { NavLinks } from "./NavLinks";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="-ml-2 inline-flex size-11 items-center justify-center rounded-md text-earth transition-colors hover:bg-ivory md:hidden"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      <Drawer open={open} onClose={close} title="Menu" side="left">
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
          <NavLinks orientation="vertical" onNavigate={close} />
          <p className="mt-6 text-sm text-muted">
            Questions about ordering or delivery?{" "}
            <Link href="/faq" onClick={close} className="text-earth underline underline-offset-4">
              Read our FAQ
            </Link>
          </p>
        </nav>
        <div className="border-t border-sand/70 p-6">
          <p className="mb-3 text-sm text-muted">
            Need help choosing? Chat with us on WhatsApp.
          </p>
          <Button href={generalEnquiryUrl} variant="sage" fullWidth>
            WhatsApp {siteConfig.whatsapp.displayNumber}
          </Button>
        </div>
      </Drawer>
    </>
  );
}
