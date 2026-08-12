"use client";

import {
  useNavigationAction,
  useNavigationState,
} from "@/components/providers/NavigationProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { navigationDataType } from "@/types/navigation";

const headerOffset = `${navigationConfig.header.headerOffsetPx}px`;

interface NavbarMobileProps {
  headerData: navigationDataType["header"];
  isOpen: boolean;
}

/**
 * NavbarMobile.tsx
 * --------------------------------------------------------------
 * Slide-in drawer + backdrop. Always mounted (translate-x + opacity
 * only) instead of conditionally rendered, so open/close animates
 * smoothly instead of popping — and so `aria-hidden` can correctly
 * reflect the closed state for assistive tech without an unmount.
 *
 * Each top-level tab with a `dropdown` becomes an accordion section
 * (`activeMobileCategory`, one open at a time) rather than the desktop
 * hover mega-menu — hover has no mobile equivalent, so mobile gets its
 * own interaction model on the same underlying data.
 */
const NavbarMobile = ({ headerData, isOpen }: NavbarMobileProps) => {
  const activeMobileCategory = useNavigationState(
    navigationConfig.NAMESPACE.navbar,
    "activeMobileCategory",
  );
  const { toggleMobileCategory, setMobileMenuOpen } = useNavigationAction(
    navigationConfig.NAMESPACE.navbar,
  );

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setMobileMenuOpen(false)}
        style={{ top: headerOffset }}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 bg-black/40 transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Drawer */}
      <div
        aria-hidden={!isOpen}
        style={{ top: headerOffset }}
        className={cn(
          "fixed inset-y-0 right-0 z-40 flex flex-col overflow-y-auto border-l border-border bg-popover shadow-xl transition-transform duration-300",
          navigationConfig.mobileDrawer.widthClass,
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <ul className="flex flex-col divide-y divide-border">
          {headerData.navigation?.map((tab) => {
            const hasDropdown = Boolean(tab.dropdown?.length);
            const isExpanded = activeMobileCategory === tab.id;

            return (
              <li key={tab.id} className="flex flex-col">
                {hasDropdown ? (
                  <button
                    type="button"
                    onClick={() => toggleMobileCategory(tab.id)}
                    aria-expanded={isExpanded}
                    className="flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-foreground"
                  >
                    {tab.title}
                    <svg
                      viewBox="0 0 12 12"
                      className={cn(
                        "size-3 shrink-0 transition-transform duration-200",
                        isExpanded && "rotate-180",
                      )}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 4.5 6 8l3.5-3.5"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ) : (
                  <a
                    href={tab.href ?? "#"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-5 py-4 text-sm font-medium text-foreground"
                  >
                    {tab.title}
                  </a>
                )}

                <div
                  className={cn(
                    "grid overflow-hidden transition-[grid-template-rows] duration-300",
                    isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="min-h-0">
                    {tab.dropdown?.map((category) => (
                      <div key={category.category} className="px-5 pb-3">
                        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {category.category}
                        </span>
                        <ul className="mt-2 flex flex-col gap-2.5">
                          {category.items.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-sm text-foreground/80"
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default NavbarMobile;
