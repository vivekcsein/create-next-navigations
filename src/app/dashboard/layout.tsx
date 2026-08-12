import AppDashboardLayout from "@/components/layouts/AppDashboardLayout";
import AppServerLayout from "@/components/layouts/AppServerLayout";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

/**
 * dashboard/layout.tsx
 * --------------------------------------------------------------
 * The dashboard keeps the GLOBAL Header/Footer (`AppServerLayout`) and
 * additionally gets the sidebar/top-bar shell (`AppDashboardLayout`)
 * nested inside it — not the other way around.
 *
 * Why the order matters: `AppServerLayout` renders the fixed, full-width
 * global `Header` (position: fixed, z-50) and applies the matching
 * `paddingTop` to its own `<main>`. If `AppDashboardLayout` were the
 * OUTER wrapper instead, the sidebar would render as a sibling of that
 * `<main>` padding rather than inside it — so the sidebar would start
 * at the very top of the viewport, underneath the fixed header, instead
 * of below it. Keeping `AppServerLayout` outermost means the sidebar
 * and top bar inherit the correct top offset for free, and the global
 * Footer still closes out the page after all dashboard content.
 */
export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <AppServerLayout>
      <AppDashboardLayout>{children}</AppDashboardLayout>
    </AppServerLayout>
  );
}
