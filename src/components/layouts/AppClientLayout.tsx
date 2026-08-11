"use client";
import ThemeProvider from "../providers/ThemeProvider";

interface AppClientLayoutProps {
  children: React.ReactNode;
}

const AppClientLayout = (props: AppClientLayoutProps) => {
  const { children } = props;
  return <ThemeProvider>{children}</ThemeProvider>;
};

export default AppClientLayout;
