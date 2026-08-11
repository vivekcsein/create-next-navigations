import type { navigationDataType } from "@/types/navigation";
import FooterDesktop from "../features/navigation/footer/FooterDesktop";
import FooterMobile from "../features/navigation/footer/FooterMobile";

interface FooterProps {
  footerData: navigationDataType["footer"];
  isResponsive: boolean;
}

const Footer = ({ isResponsive, footerData }: FooterProps) => {
  return (
    <footer className="global-footer bg-green-400 h-20">
      {footerData.navigation?.length > 0 && isResponsive ? (
        <FooterDesktop navigation={footerData} />
      ) : (
        <FooterMobile navigation={footerData} />
      )}
      {footerData.navigation?.length === 0 &&
        "No footer navigation defined. Add some!"}
    </footer>
  );
};

export default Footer;
