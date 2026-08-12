"use client";

import { cn } from "@/packages/utils/cn";

interface HamburgerMenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * HamburgerMenu.tsx
 * --------------------------------------------------------------
 * The mobile nav trigger button itself (three bars -> X). Purely
 * presentational + controlled — Header owns the "navbar" namespace
 * state and passes `isOpen`/`onToggle` down, so this component has zero
 * NavigationProvider awareness and could be reused for any drawer.
 */
const HamburgerMenu = ({ isOpen, onToggle }: HamburgerMenuProps) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="relative flex size-10 shrink-0 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent/10"
    >
      <span className="relative flex h-4 w-5 flex-col justify-between">
        <span
          className={cn(
            "h-0.5 w-full rounded-full bg-current transition-transform duration-300",
            isOpen && "translate-y-[7px] rotate-45",
          )}
        />
        <span
          className={cn(
            "h-0.5 w-full rounded-full bg-current transition-opacity duration-200",
            isOpen && "opacity-0",
          )}
        />
        <span
          className={cn(
            "h-0.5 w-full rounded-full bg-current transition-transform duration-300",
            isOpen && "-translate-y-[7px] -rotate-45",
          )}
        />
      </span>
    </button>
  );
};

export default HamburgerMenu;
