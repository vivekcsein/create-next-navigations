import { getNavigationData } from "@/packages/api/api.fetch";
import type { navigationDataType } from "@/types/navigation";
import AppResponsiveLayout from "./AppResponsiveLayout";

interface AppServerLayoutProps {
  children: React.ReactNode;
}

const AppServerLayout = async ({ children }: AppServerLayoutProps) => {
  const navigationData = (await getNavigationData()) as unknown as {
    layout: navigationDataType;
  };

  return (
    <AppResponsiveLayout
      headerData={navigationData.layout.header}
      footerData={navigationData.layout.footer}
    >
      {children}
    </AppResponsiveLayout>
  );
};

export default AppServerLayout;
