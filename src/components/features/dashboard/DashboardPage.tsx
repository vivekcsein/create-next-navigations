"use client";

import { useNavigationLayout } from "@/components/providers/DashboardProvider";
import { dashboardConfig } from "./dashboard.config";

/**
 * DashboardPage.tsx
 * --------------------------------------------------------------
 * The content panel. Looks up the active section's `component` from
 * `dashboardConfig.sections` and renders it — adding a new tab is
 * purely a `dashboard.config.ts` edit, never a change here.
 */
const DashboardPage = () => {
  const { activePageId } = useNavigationLayout();
  const activeSection = dashboardConfig.sections.find(
    (section) => section.id === activePageId,
  );

  if (!activeSection) {
    return (
      <p className="text-sm text-muted-foreground">
        Unknown section "{activePageId}".
      </p>
    );
  }

  const ActiveComponent = activeSection.component;
  return <ActiveComponent />;
};

export default DashboardPage;
