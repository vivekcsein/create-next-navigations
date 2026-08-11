import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { navigationDataType } from "@/types/navigation";

import HamburgerMenu from "../features/navigation/navbar/HamburgerMenu";
import NavbarDesktop from "../features/navigation/navbar/NavbarDesktop";
import NavbarMobile from "../features/navigation/navbar/NavbarMobile";

interface HeaderProps {
  sticky?: boolean;
  headerData: navigationDataType["header"];
  isResponsive: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Header = ({
  sticky = true,
  headerData,
  isResponsive,
  mobileMenuOpen,
  setMobileMenuOpen,
}: HeaderProps) => {
  return (
    <header
      className={cn(
        "global-header",
        navigationConfig.header.className,
        sticky && "fixed inset-y-0 top-0 z-50",
      )}
    >
      <div className="header-main">
        {!isResponsive && <NavbarDesktop headerData={headerData} />}

        {isResponsive && (
          <HamburgerMenu
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
        )}
      </div>

      {isResponsive && mobileMenuOpen && (
        <div className="mobile-drawer">
          <NavbarMobile headerData={headerData} />
        </div>
      )}
    </header>
  );
};

export default Header;
