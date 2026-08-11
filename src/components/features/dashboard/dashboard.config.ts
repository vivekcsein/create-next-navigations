import {
  DashboardSquare01Icon,
  Settings01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import dynamic from "next/dynamic";
import LoadingPage from "@/components/layouts/LoadingPage";
import type { NavigationLayoutSection } from "@/types/navigation";

/**
 * ---------------------------------------------------------------------------
 * The one array that drives both the sidebar nav items and which component
 * renders in the content panel. Add/remove/reorder a section here and both
 * update automatically — nothing else needs to change.
 *
 * Each `component` is a `next/dynamic` reference, not a direct import, so a
 * section's code is only fetched the moment its tab becomes active instead
 * of bloating the initial bundle with every dashboard tab up front.
 */

const OverviewSection = dynamic(
  () => import("@/components/features/dashboard/sections/OverviewSection"),
  {
    loading: LoadingPage,
  },
);

const TeamSection = dynamic(
  () => import("@/components/features/dashboard/sections/OverviewSection"),
  {
    loading: LoadingPage,
  },
);

const SettingsSection = dynamic(
  () => import("@/components/features/dashboard/sections/OverviewSection"),
  {
    loading: LoadingPage,
  },
);

export const dashboardSections: NavigationLayoutSection[] = [
  {
    id: "overview",
    label: "Overview",
    icon: DashboardSquare01Icon,
    component: OverviewSection,
  },
  {
    id: "team",
    label: "Team",
    icon: UserGroupIcon,
    component: TeamSection,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings01Icon,
    component: SettingsSection,
  },
];

// ✅ Extract union of all `id` values
export type dashboardSectionsId = (typeof dashboardSections)[number]["id"];

export const dashboardConfig = {
  sections: dashboardSections,
  // ✅ Extract union of all `id` values
  activeSectionId: "overview" as dashboardSectionsId,
};
