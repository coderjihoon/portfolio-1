"use client";

import { cn } from "@/lib/utils";
import { useActiveSection } from "@/lib/scroll";
import type { WorkSection } from "@/types/site";

type WorkSidebarProps = {
  sections: WorkSection[];
};

export function WorkSidebar({ sections }: WorkSidebarProps) {
  const activeId = useActiveSection(sections.map((section) => section.id));

  return (
    <aside className="top-24 hidden h-fit rounded-2xl border border-border bg-card p-4 lg:sticky lg:block">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Work Index</h2>
      <nav className="space-y-1">
        {sections.map((section) => {
          const active = section.id === activeId;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm transition",
                active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {section.title}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
