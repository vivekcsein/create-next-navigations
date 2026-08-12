import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  Cancel01Icon,
  CheckmarkCircle01Icon,
  Home01Icon,
  Menu01Icon,
  Moon01Icon,
  Search01Icon,
  Settings01Icon,
  Sun01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type HugeiconsIconProps } from "@hugeicons/react";

/**
 * AppIcons.tsx
 * --------------------------------------------------------------
 * Despite the filename (kept for backward compatibility with existing
 * `AppIconsName` references in `types/navigation.d.ts`), this registry
 * is backed by `@hugeicons/*` — the icon set actually installed in this
 * project (see `dashboard.config.ts`'s sidebar icons). No `lucide-react`
 * dependency is added just for this.
 *
 * Only icons listed here are usable via `NavigationItem.icon`, on
 * purpose — an unbounded icon import would let any of hugeicons'
 * icons leak into the bundle through a typo-free string. Add an icon
 * here (and to the map) when the design actually needs it.
 */
export const LUCIDE_ICON_REGISTRY = {
  arrowRight: ArrowRight01Icon,
  check: CheckmarkCircle01Icon,
  chevronDown: ArrowDown01Icon,
  chevronRight: ArrowRight02Icon,
  home: Home01Icon,
  menu: Menu01Icon,
  moon: Moon01Icon,
  search: Search01Icon,
  settings: Settings01Icon,
  sun: Sun01Icon,
  close: Cancel01Icon,
} as const;

export type AppIconsName = keyof typeof LUCIDE_ICON_REGISTRY;

type AppIconsProps = Omit<HugeiconsIconProps, "icon"> & {
  name: AppIconsName;
};

/**
 *   <AppIcons name="chevronDown" size={16} />
 */
const AppIcons = ({ name, ...props }: AppIconsProps) => {
  return <HugeiconsIcon icon={LUCIDE_ICON_REGISTRY[name]} {...props} />;
};

export default AppIcons;
