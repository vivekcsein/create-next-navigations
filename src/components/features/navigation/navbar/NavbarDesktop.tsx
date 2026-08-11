import type { navigationDataType } from "@/types/navigation";

interface NavbarDesktopProps {
  headerData: navigationDataType["header"];
}

const NavbarDesktop = ({ headerData }: NavbarDesktopProps) => {
  return (
    <ul>
      {" "}
      {headerData.navigation?.map((item) => {
        return <li key={item.id}>{item.title}</li>;
      })}
    </ul>
  );
};

export default NavbarDesktop;
