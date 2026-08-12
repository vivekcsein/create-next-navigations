"use client";

import {
  useNavigationAction,
  useNavigationState,
} from "@/components/providers/NavigationProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { navigationDataType } from "@/types/navigation";

import HamburgerMenu from "../features/navigation/navbar/HamburgerMenu";
import NavbarDesktop from "../features/navigation/navbar/NavbarDesktop";
import NavbarMobile from "../features/navigation/navbar/NavbarMobile";

interface HeaderProps {
  sticky?: boolean;
  headerData: navigationDataType["header"];
  isResponsive: boolean;
}

/**
 * Header.tsx
 * --------------------------------------------------------------
 * Presentation shell only — it never branches on visual style directly.
 * Its look comes entirely from `navigationConfig.header.variant`
 * resolved through `variantClassName`, so a client-specific theme is a
 * one-line config edit (see navigation.config.ts's `HeaderVariant`),
 * not a change here.
 *
 * All open/close state (desktop dropdown, mobile drawer) lives in the
 * "navbar" NavigationProvider namespace, so it's reachable from
 * anywhere — e.g. a "Skip to menu" link elsewhere on the page could open
 * the drawer via `useNavigationAction("navbar")` without prop-drilling
 * through Header at all.
 */
const Header = ({ sticky = true, headerData, isResponsive }: HeaderProps) => {
  const { header } = navigationConfig;

  // Header only subscribes to the one slice it renders conditionally on;
  // a mega-menu hover elsewhere never re-renders this component.
  const mobileMenuOpen = useNavigationState(
    navigationConfig.NAMESPACE.navbar,
    "mobileMenuOpen",
  );
  const { setMobileMenuOpen } = useNavigationAction(
    navigationConfig.NAMESPACE.navbar,
  );

  return (
    <header
      className={cn(
        "global-header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        header.className,
        header.variantClassName[header.variant],
      )}
      data-sticky={sticky}
    >
      <div className="header-main mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <a
          href={headerData.logo.href}
          className="flex shrink-0 items-center gap-2 font-semibold"
        >
          {/* Swap for next/image once a real logo asset lands. */}
          <span className="text-lg tracking-tight">{headerData.logo.alt}</span>
        </a>

        {!isResponsive && <NavbarDesktop headerData={headerData} />}

        {isResponsive && (
          <HamburgerMenu
            isOpen={mobileMenuOpen}
            onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        )}
      </div>

      {isResponsive && (
        <NavbarMobile headerData={headerData} isOpen={mobileMenuOpen} />
      )}
    </header>
  );
};

export default Header;
