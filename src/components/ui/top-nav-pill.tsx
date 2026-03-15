"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useActiveSection } from "@/lib/scroll";
import type { NavItem } from "@/types/site";

import { buttonVariants } from "@/components/ui/button";

type TopNavPillProps = {
  items: NavItem[];
  isHome?: boolean;
};

export function TopNavPill({ items, isHome = false }: TopNavPillProps) {
  const pathname = usePathname();
  const activeSection = useActiveSection(["Highlights", "Contact"]);

  const isItemActive = (item: NavItem) => {
    if (item.href === "/work") {
      return pathname.startsWith("/work") || pathname.startsWith("/project/");
    }

    if (!isHome || !item.href.startsWith("#")) {
      return false;
    }

    return item.href === `#${activeSection}`;
  };

  const normalizeHref = (href: string) => {
    if (href.startsWith("#")) {
      return isHome ? href : `/${href}`;
    }

    return href;
  };

  return (
    <header className="sticky top-3 z-50 flex justify-center px-3">
      <nav className="rounded-full border border-border bg-background/95 p-2 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <ul className="flex flex-wrap items-center justify-center gap-1">
          {items.map((item) => {
            const active = isItemActive(item);

            if (item.external) {
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      buttonVariants({
                        variant: active ? "default" : "ghost",
                        size: "sm",
                      }),
                      "rounded-full"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            }

            return (
              <li key={item.label}>
                <Link
                  href={normalizeHref(item.href)}
                  className={cn(
                    buttonVariants({
                      variant: active ? "default" : "ghost",
                      size: "sm",
                    }),
                    "rounded-full"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
