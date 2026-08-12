"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigationLayout } from "@/components/providers/DashboardProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { NavigationLayoutSection } from "@/types/navigation";

const headerOffsetPx = navigationConfig.header.headerOffsetPx;

interface SidebarDesktopProps {
  sections: NavigationLayoutSection[];
}

/**
 * SidebarDesktop.tsx
 * --------------------------------------------------------------
 * Collapsible left rail. `isCollapsed`/`toggleCollapsed` come from
 * `useNavigationLayout()` (DashboardProvider), which itself delegates
 * that chrome state to the "dashboard" NavigationProvider namespace —
 * this component never talks to NavigationProvider directly, so a
 * future non-sidebar consumer of the same collapse state stays
 * decoupled from this file.
 */
const SidebarDesktop = ({ sections }: SidebarDesktopProps) => {
  const { activePageId, setActivePageId, isCollapsed, toggleCollapsed } =
    useNavigationLayout();
  const { sidebar } = navigationConfig;

  return (
    <aside
      style={{
        width: isCollapsed
          ? sidebar.collapsedWidthPx
          : `max(${sidebar.expandedMinWidthPx}px, ${sidebar.expandedWidthPercent}%)`,
        transitionDuration: `${sidebar.collapseTransitionMs}ms`,
        // Sticks BELOW the global fixed Header (see dashboard/layout.tsx)
        // instead of `top-0`, which would scroll it half-hidden behind
        // the header's z-50 stacking context.
        top: headerOffsetPx,
        height: `calc(100vh - ${headerOffsetPx}px)`,
      }}
      className="sticky hidden shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-[width] md:flex"
    >
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {sections.map((section) => {
          const isActive = section.id === activePageId;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => setActivePageId(section.id)}
              title={isCollapsed ? section.label : undefined}
              aria-current={isActive}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive &&
                  "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
                isCollapsed && "justify-center px-0",
              )}
            >
              <HugeiconsIcon
                icon={section.icon}
                size={18}
                className="shrink-0"
              />
              {!isCollapsed && (
                <span className="truncate">{section.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={toggleCollapsed}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={cn(
          "flex items-center gap-2 border-t border-sidebar-border px-3 py-3 text-xs text-sidebar-foreground/70 transition-colors hover:text-sidebar-foreground",
          isCollapsed && "justify-center",
        )}
      >
        <svg
          viewBox="0 0 12 12"
          className={cn(
            "size-3 shrink-0 transition-transform duration-200",
            isCollapsed && "rotate-180",
          )}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 2.5 3.5 6 8 9.5"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {!isCollapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
};

export default SidebarDesktop;
