import type { navigationDataType } from "@/types/navigation";

type FooterDesktopProps = {
  navigation: navigationDataType["footer"];
};

const FooterDesktop = ({ navigation }: FooterDesktopProps) => {
  const links = navigation?.navigation;
  return (
    <ul className="w-full flex gap-5 justify-between">
      {" "}
      {links?.map((item) => {
        return <li key={item.id}>{item.title}</li>;
      })}
    </ul>
  );
};

export default FooterDesktop;
