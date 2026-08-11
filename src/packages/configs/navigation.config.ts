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

export const navigationConfig = {
  /** Height (px) of the fixed global `Header`. Override per-instance via `NavigationLayoutShell`'s `headerOffsetPx` prop. */
  header: {
    headerOffsetPx: 80,
    height: "80px",
    className: "h-20",
  },

  mobileDrawer: {
    widthClass: "w-[80%] max-w-xs",
  },

  storageKeys: {
    /** localStorage key `useLocalStorage` persists the collapsed rail state under. */
    isCollapsed: "nav-layout:is-collapsed",
  },

  sidebar: sidebarConfig,

  navigationData: navigationData,
} as const;

export type navigationConfig = typeof navigationConfig;
