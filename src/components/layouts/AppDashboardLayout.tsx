"use client";

import DashboardTopBar from "@/components/features/dashboard/DashboardTopBar";
import { dashboardConfig } from "@/components/features/dashboard/dashboard.config";
import SidebarDesktop from "@/components/features/dashboard/sidebar/SidebarDesktop";
import SidebarMobile from "@/components/features/dashboard/sidebar/SidebarMobile";
import DashboardProvider from "@/components/providers/DashboardProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";

interface AppDashboardLayoutProps {
  children: React.ReactNode;
}

/**
 * AppDashboardLayout.tsx
 * --------------------------------------------------------------
 * The dashboard shell: sidebar (desktop rail / mobile drawer) + top bar
 * + content panel. A sibling to `AppResponsiveLayout` (the marketing
 * shell), NOT a variant of it — the two never share a component, only
 * the same `NavigationProvider` registry (via each's own namespace) and
 * design tokens, so restyling one never risks the other.
 *
 * Rendered NESTED INSIDE the global `AppServerLayout`/`AppResponsiveLayout`
 * (see `app/dashboard/layout.tsx`) rather than wrapping it — that keeps
 * this shell inside the padded `<main>` that already accounts for the
 * fixed global Header's height, so the sidebar/top bar's own sticky
 * offsets (`navigationConfig.header.headerOffsetPx`) correctly stick
 * just below the header instead of underneath it.
 *
 * `DashboardProvider` is mounted here, scoped to just the dashboard
 * route tree, so `useNavigationLayout()` is only ever available where a
 * dashboard section actually exists.
 */
const AppDashboardLayout = ({ children }: AppDashboardLayoutProps) => {
  return (
    <DashboardProvider>
      <div
        className="flex w-full"
        style={{
          minHeight: `calc(100vh - ${navigationConfig.header.headerOffsetPx}px)`,
        }}
      >
        <SidebarDesktop sections={dashboardConfig.sections} />
        <SidebarMobile sections={dashboardConfig.sections} />

        <div className="flex min-h-0 flex-1 flex-col">
          <DashboardTopBar />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default AppDashboardLayout;
