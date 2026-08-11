import type { navigationDataType } from "@/types/navigation";

interface FooterMobileProps {
  navigation: navigationDataType["footer"];
}
const FooterMobile = ({ navigation }: FooterMobileProps) => {
  const links = navigation?.navigation;
  return (
    <ul>
      {" "}
      {links?.map((item) => {
        return <li key={item.id}>{item.title}</li>;
      })}
    </ul>
  );
};

export default FooterMobile;
