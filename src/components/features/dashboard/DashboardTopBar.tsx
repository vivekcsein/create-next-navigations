"use client";

import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigationLayout } from "@/components/providers/DashboardProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { dashboardConfig } from "./dashboard.config";

const headerOffsetPx = navigationConfig.header.headerOffsetPx;

/**
 * DashboardTopBar.tsx
 * --------------------------------------------------------------
 * Unified top bar for the dashboard shell: mobile sidebar trigger +
 * breadcrumb-style active-section label. Intentionally thin for now —
 * this is the seam where search/notifications/user-menu (Phase 3) get
 * added, each as its own component dropped in here.
 */
const DashboardTopBar = () => {
  const { activePageId, setIsMobileOpen } = useNavigationLayout();
  const activeSection = dashboardConfig.sections.find(
    (section) => section.id === activePageId,
  );

  return (
    <header
      style={{ top: headerOffsetPx }}
      className="sticky z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background px-4 md:px-6"
    >
      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open sidebar"
        className="flex size-9 items-center justify-center rounded-md hover:bg-accent/10 md:hidden"
      >
        <HugeiconsIcon icon={Menu01Icon} size={20} />
      </button>

      <h1 className="text-sm font-semibold text-foreground">
        {activeSection?.label ?? "Dashboard"}
      </h1>
    </header>
  );
};

export default DashboardTopBar;
