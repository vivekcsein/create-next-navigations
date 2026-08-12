"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import {
  createNavigationStore,
  type NavigationStore,
} from "@/packages/store/navigation.store";
import type {
  NavigationKey,
  NavigationNamespace,
  NavigationState,
} from "@/types/navigation";

/**
 * NavigationProvider.tsx
 * --------------------------------------------------------------
 * ONE provider, MANY isolated stores — one per namespace.
 *
 * Mount `<NavigationProvider>` once near the app root (see
 * `AppClientLayout`). Every consumer then addresses a specific
 * navigation instance by string key:
 *
 *   useNavigationState("navbar", "mobileMenuOpen")
 *   useNavigationAction("navbar").toggleMobileMenu()
 *
 *   useNavigationState("dashboard", "isCollapsed")
 *   useNavigationAction("dashboard").toggleCollapsed()
 *
 * A namespace's store is created lazily, the first time it's asked for,
 * and then reused for the lifetime of the provider — so "navbar" and
 * "dashboard" (or a future "docs-header") never share state, never
 * notify each other's subscribers, and never require a second
 * `<NavigationProvider>` wrapper just to get isolation.
 */

type NavigationRegistry = {
  getStore: (namespace: NavigationNamespace) => NavigationStore;
};

const NavigationRegistryContext = createContext<NavigationRegistry | null>(
  null,
);

type NavigationProviderProps = {
  children: ReactNode;
};

const NavigationProvider = ({ children }: NavigationProviderProps) => {
  // Lives for the provider's whole lifetime; not state, so a plain ref
  // (no re-render should ever happen because a namespace was created).
  const storesRef = useRef<Map<NavigationNamespace, NavigationStore>>(
    new Map(),
  );

  const getStore = useCallback((namespace: NavigationNamespace) => {
    const existing = storesRef.current.get(namespace);
    if (existing) return existing;

    const created = createNavigationStore();
    storesRef.current.set(namespace, created);
    return created;
  }, []);

  const registry = useMemo<NavigationRegistry>(
    () => ({ getStore }),
    [getStore],
  );

  return (
    <NavigationRegistryContext.Provider value={registry}>
      {children}
    </NavigationRegistryContext.Provider>
  );
};

/**
 * Resolves (and memoizes) the store for one namespace. Internal —
 * consumers use `useNavigationState`/`useNavigationAction` below, not
 * this directly.
 */
const useNamespaceStore = (namespace: NavigationNamespace): NavigationStore => {
  const registry = useContext(NavigationRegistryContext);
  if (registry === null) {
    throw new Error(
      "useNavigationState/useNavigationAction must be used within a NavigationProvider",
    );
  }

  // `getStore` is referentially stable (useCallback, empty deps), and it
  // returns the SAME store instance for a given namespace on every call
  // (registry map lookup) — so re-deriving this on each render is cheap
  // and never produces a "new" store that would reset subscriptions.
  return useMemo(() => registry.getStore(namespace), [registry, namespace]);
};

/**
 * Reads a single key out of one namespace's navigation state.
 * Unlike a plain Context value, this only re-renders the calling
 * component when THAT key, in THAT namespace, changes — a navbar
 * dropdown hover never re-renders the dashboard sidebar, and vice versa.
 *
 *   const isOpen = useNavigationState("dashboard", "isMobileOpen");
 */
export const useNavigationState = <K extends NavigationKey>(
  namespace: NavigationNamespace,
  key: K,
): NavigationState[K] => {
  const store = useNamespaceStore(namespace);

  const subscribe = useCallback(
    (onStoreChange: () => void) => store.subscribe(key, onStoreChange),
    [store, key],
  );

  const getSnapshot = useCallback(() => store.getSlice(key), [store, key]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
};

/**
 * Full set of dispatchers for one namespace. Covers both the
 * navbar-shaped slices (dropdown/mobile-menu) and the
 * sidebar/dashboard-shaped slices (collapse/mobile-panel) because every
 * namespace shares the same `NavigationState` shape — a navbar instance
 * simply never calls `toggleCollapsed`, and a sidebar instance never
 * calls `setActiveDropdown`.
 *
 * Stable identity across renders (useCallback + [store]), so passing
 * these straight down as props never breaks a child's `React.memo`.
 *
 *   const { toggleMobileMenu } = useNavigationAction("navbar");
 *   const { toggleCollapsed } = useNavigationAction("dashboard");
 */
export type NavigationAction = {
  // -- navbar-shaped --------------------------------------------------
  setActiveDropdown: (id: string | null) => void;
  setActiveMobileCategory: (id: string | null) => void;
  toggleMobileCategory: (id: string) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;

  // -- sidebar/dashboard-shaped ----------------------------------------
  setIsCollapsed: (collapsed: boolean) => void;
  toggleCollapsed: () => void;
  setIsMobileOpen: (open: boolean) => void;
  toggleMobileOpen: () => void;

  // -- shared -----------------------------------------------------------
  closeAll: () => void;
};

export const useNavigationAction = (
  namespace: NavigationNamespace,
): NavigationAction => {
  const store = useNamespaceStore(namespace);

  const setActiveDropdown = useCallback(
    (id: string | null) => store.setSlice("activeDropdown", id),
    [store],
  );

  const setActiveMobileCategory = useCallback(
    (id: string | null) => store.setSlice("activeMobileCategory", id),
    [store],
  );

  const toggleMobileCategory = useCallback(
    (id: string) =>
      store.setSlice("activeMobileCategory", (prev) =>
        prev === id ? null : id,
      ),
    [store],
  );

  const setMobileMenuOpen = useCallback(
    (open: boolean) => store.setSlice("mobileMenuOpen", open),
    [store],
  );

  const toggleMobileMenu = useCallback(
    () => store.setSlice("mobileMenuOpen", (prev) => !prev),
    [store],
  );

  const setIsCollapsed = useCallback(
    (collapsed: boolean) => store.setSlice("isCollapsed", collapsed),
    [store],
  );

  const toggleCollapsed = useCallback(
    () => store.setSlice("isCollapsed", (prev) => !prev),
    [store],
  );

  const setIsMobileOpen = useCallback(
    (open: boolean) => store.setSlice("isMobileOpen", open),
    [store],
  );

  const toggleMobileOpen = useCallback(
    () => store.setSlice("isMobileOpen", (prev) => !prev),
    [store],
  );

  const closeAll = useCallback(() => {
    store.setSlice("activeDropdown", null);
    store.setSlice("activeMobileCategory", null);
    store.setSlice("mobileMenuOpen", false);
    store.setSlice("isMobileOpen", false);
  }, [store]);

  return {
    setActiveDropdown,
    setActiveMobileCategory,
    toggleMobileCategory,
    setMobileMenuOpen,
    toggleMobileMenu,
    setIsCollapsed,
    toggleCollapsed,
    setIsMobileOpen,
    toggleMobileOpen,
    closeAll,
  };
};

export default NavigationProvider;
