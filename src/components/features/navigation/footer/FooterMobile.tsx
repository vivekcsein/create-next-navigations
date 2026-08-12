"use client";

import {
  useNavigationAction,
  useNavigationState,
} from "@/components/providers/NavigationProvider";
import { navigationConfig } from "@/packages/configs/navigation.config";
import { cn } from "@/packages/utils/cn";
import type { navigationDataType } from "@/types/navigation";

interface FooterMobileProps {
  navigation: navigationDataType["footer"];
}

/**
 * FooterMobile.tsx
 * --------------------------------------------------------------
 * Stacked accordion of link groups. Uses its OWN "footer" namespace
 * (not "navbar") — a demonstration of why namespacing matters: this
 * accordion's open group and the header's mobile-drawer accordion both
 * read/write `activeMobileCategory`, but on separate store instances,
 * so expanding a footer group never affects the header drawer.
 */
const FooterMobile = ({ navigation }: FooterMobileProps) => {
  const activeGroup = useNavigationState(
    navigationConfig.NAMESPACE.footer,
    "activeMobileCategory",
  );
  const { toggleMobileCategory } = useNavigationAction(
    navigationConfig.NAMESPACE.footer,
  );

  const groups = navigation?.navigation;

  return (
    <div className="flex w-full flex-col px-5 py-6">
      <ul className="flex flex-col divide-y divide-border">
        {groups?.map((group) => {
          const id = group.id ?? group.title ?? "";
          const isExpanded = activeGroup === id;

          return (
            <li key={id} className="flex flex-col">
              <button
                type="button"
                onClick={() => toggleMobileCategory(id)}
                aria-expanded={isExpanded}
                className="flex items-center justify-between py-4 text-left text-sm font-medium text-foreground"
              >
                {group.title}
                <svg
                  viewBox="0 0 12 12"
                  className={cn(
                    "size-3 shrink-0 transition-transform duration-200",
                    isExpanded && "rotate-180",
                  )}
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                className={cn(
                  "grid overflow-hidden transition-[grid-template-rows] duration-300",
                  isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="min-h-0 pb-3">
                  <ul className="flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className="text-sm text-muted-foreground"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
        {navigation.copyright}
      </p>
    </div>
  );
};

export default FooterMobile;
