import type { navigationDataType } from "@/types/navigation";
import FooterDesktop from "../features/navigation/footer/FooterDesktop";
import FooterMobile from "../features/navigation/footer/FooterMobile";

interface FooterProps {
  footerData: navigationDataType["footer"];
  isResponsive: boolean;
}

/**
 * Footer.tsx
 * --------------------------------------------------------------
 * `isResponsive` means "mobile or tablet viewport" (see
 * AppResponsiveLayout) — so the STACKED FooterMobile renders when
 * `isResponsive` is true, and the multi-column FooterDesktop renders
 * otherwise. (Previously inverted — flagged in the audit.)
 */
const Footer = ({ isResponsive, footerData }: FooterProps) => {
  const hasNavigation = (footerData.navigation?.length ?? 0) > 0;

  return (
    <footer className="global-footer border-t border-border bg-card">
      {hasNavigation ? (
        isResponsive ? (
          <FooterMobile navigation={footerData} />
        ) : (
          <FooterDesktop navigation={footerData} />
        )
      ) : (
        <p className="px-6 py-8 text-sm text-muted-foreground">
          No footer navigation defined. Add some!
        </p>
      )}
    </footer>
  );
};

export default Footer;
