"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigationLayout } from "@/components/providers/DashboardProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { NavigationLayoutSection } from "@/types/navigation";

const headerOffset = `${navigationConfig.header.headerOffsetPx}px`;

interface SidebarMobileProps {
  sections: NavigationLayoutSection[];
}

/**
 * SidebarMobile.tsx
 * --------------------------------------------------------------
 * Same data + same `useNavigationLayout()` contract as SidebarDesktop,
 * different chrome: a full drawer instead of a collapsible rail — same
 * always-mounted-but-translated pattern used by the navbar's
 * `NavbarMobile`, for the same reason (smooth open/close, no
 * mount/unmount flash, correct `aria-hidden` while closed).
 */
const SidebarMobile = ({ sections }: SidebarMobileProps) => {
  const { activePageId, setActivePageId, isMobileOpen, setIsMobileOpen } =
    useNavigationLayout();

  return (
    <>
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setIsMobileOpen(false)}
        style={{ top: headerOffset }}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden",
          isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <div
        aria-hidden={!isMobileOpen}
        style={{ top: headerOffset }}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex w-[80%] max-w-xs flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl transition-transform duration-300 md:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-4">
          <span className="text-sm font-semibold">Dashboard</span>
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close sidebar"
            className="rounded-md p-1.5 hover:bg-sidebar-accent"
          >
            <svg
              viewBox="0 0 12 12"
              className="size-3.5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2l8 8M10 2l-8 8"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          {sections.map((section) => {
            const isActive = section.id === activePageId;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActivePageId(section.id)}
                aria-current={isActive}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  isActive &&
                    "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
                )}
              >
                <HugeiconsIcon
                  icon={section.icon}
                  size={18}
                  className="shrink-0"
                />
                <span className="truncate">{section.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default SidebarMobile;
