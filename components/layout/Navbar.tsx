import { Logo } from "@/components/ui/Logo";
import { CartButton } from "./CartButton";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { SearchButton } from "./SearchButton";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand/60 bg-cream">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-5 sm:px-8 md:h-20 lg:px-10">
        <div className="flex items-center">
          <MobileMenu />
          <nav aria-label="Primary" className="hidden md:block">
            <NavLinks />
          </nav>
        </div>

        <Logo />

        <div className="flex items-center justify-end gap-1">
          <SearchButton />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
