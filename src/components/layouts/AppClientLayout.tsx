"use client";
import NavigationProvider from "../providers/NavigationProvider";
import ThemeProvider from "../providers/ThemeProvider";
import { TooltipProvider } from "../ui/shadcn/tooltip";

interface AppClientLayoutProps {
  children: React.ReactNode;
}

const AppClientLayout = (props: AppClientLayoutProps) => {
  const { children } = props;
  return (
    <ThemeProvider>
      <TooltipProvider>
        <NavigationProvider>{children}</NavigationProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
};

export default AppClientLayout;
