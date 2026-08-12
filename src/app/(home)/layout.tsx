import AppServerLayout from "@/components/layouts/AppServerLayout";

interface HomepageLayoutProps {
  children: React.ReactNode;
}

/**
 * (Homepage)/layout.tsx
 * --------------------------------------------------------------
 * Route-group layout: every page under `(Homepage)` gets the
 * Header/Footer chrome via `AppServerLayout`. Segregated into its own
 * route group specifically so `/dashboard` (sibling, its own layout)
 * does NOT also inherit this chrome — previously the root layout wrapped
 * every route in AppServerLayout unconditionally, which would have
 * doubled up Homepage nav on top of the dashboard shell.
 */
export default function HomepageLayout({ children }: HomepageLayoutProps) {
  return <AppServerLayout>{children}</AppServerLayout>;
}
