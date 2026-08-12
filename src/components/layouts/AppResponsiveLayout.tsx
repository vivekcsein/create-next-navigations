"use client";

import { navigationConfig } from "@/packages/configs/navigation.config";
import { useBreakpoints } from "@/packages/hooks/useBreakpoints";
import type { navigationDataType } from "@/types/navigation";
import Footer from "./Footer";
import Header from "./Header";

interface AppResponsiveLayoutProps {
  children: React.ReactNode;
  headerData: navigationDataType["header"];
  footerData: navigationDataType["footer"];
}

/**
 * AppResponsiveLayout.tsx
 * --------------------------------------------------------------
 * The marketing-site shell: sticky Header + page content + Footer.
 * Sibling to a future `AppDashboardLayout` (sidebar + top bar + content
 * panel) — the two never share a component, only the same
 * NavigationProvider registry and design tokens, so restyling one never
 * risks the other.
 */
const AppResponsiveLayout = ({
  children,
  headerData,
  footerData,
}: AppResponsiveLayoutProps) => {
  const { isMobile, isTablet, isDesktop } = useBreakpoints();

  const isResponsive = isMobile || isTablet;

  return (
    <>
      <Header
        headerData={headerData}
        isResponsive={isResponsive}
        sticky={isDesktop}
      />

      <main
        className="w-full min-h-screen"
        style={{ paddingTop: navigationConfig.header.headerOffsetPx }}
      >
        {children}
      </main>

      <Footer footerData={footerData} isResponsive={isResponsive} />
    </>
  );
};

export default AppResponsiveLayout;
