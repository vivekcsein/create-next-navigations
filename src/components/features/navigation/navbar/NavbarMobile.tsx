import type { navigationDataType } from "@/types/navigation";

interface NavbarMobileProps {
  headerData: navigationDataType["header"];
}

const NavbarMobile = ({ headerData }: NavbarMobileProps) => {
  return (
    <ul>
      {" "}
      {headerData.navigation?.map((item) => {
        return <li key={item.id}>{item.title}</li>;
      })}
    </ul>
  );
};

export default NavbarMobile;
