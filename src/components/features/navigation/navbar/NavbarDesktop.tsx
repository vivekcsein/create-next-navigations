"use client";

import { useEffect } from "react";
import {
  useNavigationAction,
  useNavigationState,
} from "@/components/providers/NavigationProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { useHoverDropdown } from "@/packages/hooks/useHoverDropdown";
import { cn } from "@/packages/utils/cn";
import type { NavigationTab, navigationDataType } from "@/types/navigation";

interface NavbarDesktopProps {
  headerData: navigationDataType["header"];
}

/**
 * NavbarDesktop.tsx
 * --------------------------------------------------------------
 * Desktop tab row. Each tab renders its OWN dropdown panel nested
 * directly inside its own `<li>` — not a panel shared/sibling at the
 * `<nav>` level.
 *
 * Bug this fixes: a shared panel positioned as a sibling of the tabs
 * meant the panel wasn't part of the hovered tab's DOM subtree. Leaving
 * the tab always scheduled a delayed close (`useHoverDropdown`), but
 * nothing about hovering the panel itself canceled that timer — so the
 * menu closed out from under the pointer ~200ms after entering it,
 * before it was reachable. Nesting the panel inside the `<li>` means
 * the browser's mouseleave/mouseenter hit-testing (which checks whether
 * `relatedTarget` is a DOM descendant) naturally treats "moved into the
 * dropdown" as "still inside the tab" — no dead zone, no timer race.
 */
const NavbarDesktop = ({ headerData }: NavbarDesktopProps) => {
  const activeDropdown = useNavigationState(
    navigationConfig.NAMESPACE.navbar,
    "activeDropdown",
  );
  const { setActiveDropdown, closeAll } = useNavigationAction(
    navigationConfig.NAMESPACE.navbar,
  );

  // Escape closes an open mega-menu from anywhere, not just on hover-out.
  useEffect(() => {
    if (!activeDropdown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDropdown, closeAll]);

  return (
    <nav
      className="flex h-full items-center"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <ul className="flex items-center gap-1">
        {headerData.navigation?.map((tab) => (
          <NavTabItem
            key={tab.id}
            tab={tab}
            activeDropdown={activeDropdown}
            onSelect={setActiveDropdown}
          />
        ))}
      </ul>
    </nav>
  );
};

type NavTabItemProps = {
  tab: NavigationTab;
  activeDropdown: string | null;
  onSelect: (id: string | null) => void;
};

const NavTabItem = ({ tab, activeDropdown, onSelect }: NavTabItemProps) => {
  const { isActive, onMouseEnter, onMouseLeave } = useHoverDropdown({
    id: tab.id,
    activeId: activeDropdown,
    onSelect,
  });

  const hasDropdown = Boolean(tab.dropdown?.length);

  return (
    <li
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <a
        href={tab.href ?? "#"}
        aria-haspopup={hasDropdown}
        aria-expanded={hasDropdown ? isActive : undefined}
        className={cn(
          "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary",
          isActive && "text-primary",
        )}
      >
        {tab.title}
        {hasDropdown && (
          <svg
            viewBox="0 0 12 12"
            className={cn(
              "size-3 shrink-0 transition-transform duration-200",
              isActive && "rotate-180",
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
        )}
      </a>

      {hasDropdown && (
        <div
          // `top-full` = zero gap against the tab it belongs to (no dead
          // zone to cross). `left-1/2 -translate-x-1/2` centers the panel
          // on the tab's own horizontal center, per spec ("connected
          // between center of the root element") rather than pinning to
          // the tab's left edge or stretching full-width.
          className={cn(
            "absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 transition-[opacity,transform] duration-200",
            isActive
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0",
          )}
        >
          <div
            // `w-max` + `max-content` columns: the panel's width is
            // exactly the size of its widest content (longest label /
            // widest category), never wider — capped by `max-w-[90vw]`
            // so it can't overflow the viewport on a narrow desktop.
            className="grid w-max max-w-[90vw] gap-x-8 gap-y-3 rounded-lg border border-border bg-popover p-6 shadow-lg"
            style={{
              gridTemplateColumns: `repeat(${tab.dropdown?.length ?? 1}, max-content)`,
            }}
          >
            {tab.dropdown?.map((category) => (
              <div key={category.category} className="flex flex-col gap-3">
                <span className="text-xs font-semibold whitespace-nowrap uppercase tracking-wide text-muted-foreground">
                  {category.category}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {category.items.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => onSelect(null)}
                        className="block text-sm whitespace-nowrap text-foreground/90 transition-colors hover:text-primary"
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
      )}
    </li>
  );
};

export default NavbarDesktop;
