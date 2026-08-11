"use client";
import NavigationProvider from "../providers/NavigationProvider";
import ThemeProvider from "../providers/ThemeProvider";

interface AppClientLayoutProps {
  children: React.ReactNode;
}

const AppClientLayout = (props: AppClientLayoutProps) => {
  const { children } = props;
  return (
    <ThemeProvider>
      <NavigationProvider>{children}</NavigationProvider>
    </ThemeProvider>
  );
};

export default AppClientLayout;
