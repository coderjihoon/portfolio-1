import Image from "next/image";

import type { SocialLink } from "@/types/site";

type SocialStripProps = {
  links: SocialLink[];
};

export function SocialStrip({ links }: SocialStripProps) {
  return (
    <section className="bg-muted/70 py-12">
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-4 gap-5 px-4">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-center rounded-xl border border-border bg-card p-3 transition hover:-translate-y-0.5"
            aria-label={link.name}
          >
            <Image src={link.iconSrc} alt={link.name} width={42} height={42} className="h-9 w-9 object-contain" />
          </a>
        ))}
      </div>
    </section>
  );
}
