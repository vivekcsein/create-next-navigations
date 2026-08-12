import type { navigationDataType } from "@/types/navigation";

type FooterDesktopProps = {
  navigation: navigationDataType["footer"];
};

const FooterDesktop = ({ navigation }: FooterDesktopProps) => {
  const groups = navigation?.navigation;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-12">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {groups?.map((group) => (
          <div key={group.id ?? group.title} className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-foreground">
              {group.title}
            </span>
            <ul className="flex flex-col gap-2">
              {group.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    title={item.description}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="border-t border-border pt-6 text-sm text-muted-foreground">
        {navigation.copyright}
      </p>
    </div>
  );
};

export default FooterDesktop;
