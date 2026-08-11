import { getNavigationData } from "@/packages/api/api.fetch";
import type { navigationDataType } from "@/types/navigation";
import Footer from "./Footer";
import Header from "./Header";

interface AppServerLayoutProps {
  children: React.ReactNode;
}

const AppServerLayout = async ({ children }: AppServerLayoutProps) => {
  const navigationData = (await getNavigationData()) as unknown as {
    layout: navigationDataType;
  };

  console.log(navigationData);

  return (
    <>
      <Header />

      <main className="min-h-screen w-full">{children}</main>

      <Footer />
    </>
  );
};

export default AppServerLayout;
