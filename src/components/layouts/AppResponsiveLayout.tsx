"use client";

import { useBreakpoints } from "@/packages/hooks/useBreakpoints";
import type { navigationDataType } from "@/types/navigation";
import { useNavigationActions } from "../providers/NavigationProvider";
import Footer from "./Footer";
import Header from "./Header";

interface AppResponsiveLayoutProps {
  children: React.ReactNode;
  headerData: navigationDataType["header"];
  footerData: navigationDataType["footer"];
}

const AppResponsiveLayout = ({
  children,
  headerData,
  footerData,
}: AppResponsiveLayoutProps) => {
  const { isMobile, isTablet, isDesktop } = useBreakpoints();
  const { setMobileMenuOpen } = useNavigationActions();

  const isResponsive = isMobile || isTablet;

  return (
    <>
      <Header
        headerData={headerData}
        isResponsive={isResponsive}
        sticky={isDesktop}
        mobileMenuOpen={isResponsive}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="min-h-screen bg-red-500 w-full">{children}</main>

      <Footer footerData={footerData} isResponsive={isResponsive} />
    </>
  );
};

export default AppResponsiveLayout;
