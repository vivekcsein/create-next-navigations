import type { navigationDataType } from "@/types/navigation";

const sidebarConfig = {
  expandedWidthPercent: 10,
  expandedMinWidthPx: 180,
  collapsedWidthPx: 72,
  collapseTransitionMs: 250,
};

const navigationData: navigationDataType = {
  header: {
    logo: {
      src: "/logo.svg",
      alt: "logo",
      href: "/",
    },

    navigation: [
      {
        id: "home",
        title: "Home",
        href: "/",
      },
      {
        id: "services",
        title: "Services",
        dropdown: [
          {
            category: "Services",
            items: [
              { label: "Web Development", href: "/web-development" },
              { label: "Mobile Development", href: "/mobile-development" },
              { label: "UI/UX Design", href: "/ui-ux-design" },
              { label: "SEO", href: "/seo" },
            ],
          },
        ],
      },
      {
        id: "help",
        title: "Help",
        dropdown: [
          {
            category: "Support",
            items: [
              { label: "FAQs", href: "/help/faqs" },
              { label: "Contact Us", href: "/help/contact" },
              { label: "Store Locator", href: "/help/stores" },
            ],
          },
        ],
      },
    ],
  },

  footer: {
    copyright: "Copyright © 2026 vivekcsein",

    navigation: [
      {
        id: "vivekcsein",
        title: "vivekcsein",
        items: [
          {
            label: "vivekcsein",
            href: "https://vivekcse.in",
            description:
              "Visit vivekcse.in for custom websites and portfolios.",
          },
        ],
      },
      {
        id: "services",
        title: "Services",
        items: [
          {
            label: "Web Development",
            href: "/web-development",
          },
          {
            label: "Mobile Development",
            href: "/mobile-development",
          },
          {
            label: "UI/UX Design",
            href: "/ui-ux-design",
          },
          {
            label: "SEO",
            href: "/seo",
          },
        ],
      },
    ],
  },
};

/**
 * Header presentation styles. The Header component itself never branches
 * on visual style — it only ever renders `headerVariantClassName[variant]`
 * — so shipping a new client-specific look is a config edit here, not a
 * Header.tsx rewrite. Add a variant, flip `navigationConfig.header.variant`,
 * done.
 */
export type HeaderVariant = "solid" | "glass" | "floating";

const headerVariantClassName: Record<HeaderVariant, string> = {
  /** Opaque background, full-bleed, border on scroll. Classic top bar. */
  solid: "bg-background border-b border-border",
  /** Translucent + backdrop-blur, sits directly on page content. */
  glass: "bg-background/70 backdrop-blur-md border-b border-border/60",
  /** Inset "floating card" — margin on all sides, rounded, shadow. */
  floating:
    "top-4! inset-x-4 rounded-xl border border-border bg-card shadow-lg",
};

/**
 * Well-known `NavigationProvider` namespace strings, centralized here so
 * a typo like "navbaar" fails obviously (unused constant) instead of
 * silently creating a disconnected store. Pass these to
 * `useNavigationState(namespace, key)` / `useNavigationAction(namespace)`.
 *
 * Custom namespaces (e.g. a docs-site sub-header) are still valid ad hoc
 * strings — this is a convenience list, not an enforced allowlist (see
 * `NavigationNamespace` in types/navigation.d.ts).
 */
const NAMESPACE = {
  /** Global site header: desktop mega-menu + mobile drawer. */
  navbar: "navbar",
  /** Dashboard chrome: collapsible desktop rail + mobile panel. */
  dashboard: "dashboard",
  /** Footer accordion (mobile): which link group is expanded. */
  footer: "footer",
} as const;

export const navigationConfig = {
  /** Height (px) of the fixed global `Header`. Override per-instance via `NavigationLayoutShell`'s `headerOffsetPx` prop. */
  header: {
    headerOffsetPx: 80,
    height: "80px",
    className: "h-20",
    /** Active presentation style — see `HeaderVariant` above. */
    variant: "solid" as HeaderVariant,
    variantClassName: headerVariantClassName,
  },

  mobileDrawer: {
    widthClass: "w-[85%] max-w-sm",
  },

  storageKeys: {
    /** localStorage key `useLocalStorage` persists the collapsed rail state under. */
    isCollapsed: "nav-layout:is-collapsed",
  },

  sidebar: sidebarConfig,

  navigationData: navigationData,

  NAMESPACE,
} as const;

export type navigationConfig = typeof navigationConfig;
