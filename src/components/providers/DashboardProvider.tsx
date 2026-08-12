"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { dashboardSectionsId } from "@/components/features/dashboard/dashboard.config";
import { dashboardConfig } from "@/components/features/dashboard/dashboard.config";
import {
  useNavigationAction,
  useNavigationState,
} from "@/components/providers/NavigationProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { useLocalStorage } from "@/packages/hooks/useLocalStorage";
import type { NavigationLayoutContextValue } from "@/types/navigation";

/**
 * DashboardProvider.tsx
 * --------------------------------------------------------------
 * Separate from `NavigationProvider` on purpose. `NavigationProvider`'s
 * "dashboard" namespace owns transient CHROME state — is the rail
 * collapsed, is the mobile panel open — the exact same kind of state a
 * navbar has, just shaped for a sidebar instead.
 *
 * This provider owns CONTENT state instead: which section is active
 * (`activePageId`), i.e. which of `dashboardConfig.sections` renders in
 * the panel. That's a dashboard-specific concern (Overview vs Team vs
 * Settings) with no navbar equivalent, so it doesn't belong in the
 * generic namespaced store — it gets its own small Context here.
 *
 * `useNavigationLayout()` still returns ONE object satisfying the full
 * `NavigationLayoutContextValue` contract (content + chrome combined),
 * so a `Sidebar` component doesn't need to know these are two different
 * underlying systems.
 */

const DashboardContext = createContext<NavigationLayoutContextValue | null>(
  null,
);

type DashboardProviderProps = {
  children: ReactNode;
  /** Overrides `dashboardConfig.activeSectionId` for the initial render. */
  initialPageId?: dashboardSectionsId;
};

const DashboardProvider = ({
  children,
  initialPageId,
}: DashboardProviderProps) => {
  const [activePageId, setActivePageIdState] = useState<string>(
    initialPageId ?? dashboardConfig.activeSectionId,
  );

  // Chrome state (collapse / mobile panel) lives in the "dashboard"
  // NavigationProvider namespace, shared with the sidebar's mobile
  // hamburger trigger etc. — see NavigationProvider.tsx.
  const isCollapsedLive = useNavigationState(
    navigationConfig.NAMESPACE.dashboard,
    "isCollapsed",
  );
  const isMobileOpen = useNavigationState(
    navigationConfig.NAMESPACE.dashboard,
    "isMobileOpen",
  );
  const {
    setIsCollapsed: setIsCollapsedStore,
    toggleCollapsed,
    setIsMobileOpen,
  } = useNavigationAction(navigationConfig.NAMESPACE.dashboard);

  // Collapsed state persists across visits. `persistedCollapsed` is the
  // stored value (arrives one render after mount — see useLocalStorage's
  // hydration-safety note); the "dashboard" namespace store is still the
  // single source of truth for RENDERING, so once the stored value shows
  // up it's pushed into the store exactly once.
  const [persistedCollapsed, persistCollapsed] = useLocalStorage(
    navigationConfig.storageKeys.isCollapsed,
    false,
  );

  useEffect(() => {
    setIsCollapsedStore(persistedCollapsed);
    // Only ever re-run when the persisted value itself changes (e.g.
    // another tab toggling it) — not on every store update, or this
    // effect would fight `setIsCollapsed` below in a loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persistedCollapsed, setIsCollapsedStore]);

  const setIsCollapsed = (collapsed: boolean) => {
    setIsCollapsedStore(collapsed);
    persistCollapsed(collapsed);
  };

  const setActivePageId = (id: string) => {
    setActivePageIdState(id);
    // Navigating to a new section always closes the mobile drawer —
    // matches the contract documented on `NavigationLayoutContextValue`.
    setIsMobileOpen(false);
  };

  const value = useMemo<NavigationLayoutContextValue>(
    () => ({
      activePageId,
      setActivePageId,
      isMobileOpen,
      setIsMobileOpen,
      isCollapsed: isCollapsedLive,
      setIsCollapsed,
      toggleCollapsed,
    }),
    [
      activePageId,
      isMobileOpen,
      isCollapsedLive,
      setIsMobileOpen,
      toggleCollapsed,
      // biome-ignore lint/correctness/useExhaustiveDependencies: <>
      setActivePageId,
      // biome-ignore lint/correctness/useExhaustiveDependencies: <>
      setIsCollapsed,
    ],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useNavigationLayout = (): NavigationLayoutContextValue => {
  const context = useContext(DashboardContext);
  if (context === null) {
    throw new Error(
      "useNavigationLayout must be used within a DashboardProvider",
    );
  }
  return context;
};

export default DashboardProvider;
