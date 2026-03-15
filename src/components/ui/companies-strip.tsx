import Image from "next/image";

import type { CompanyLogo } from "@/types/site";

type CompaniesStripProps = {
  items: CompanyLogo[];
};

export function CompaniesStrip({ items }: CompaniesStripProps) {
  return (
    <section className="bg-foreground" id="Highlights">
      <div className="mx-auto grid w-full max-w-[1424px] grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-center"
          >
            <Image
              src={item.logoSrc}
              alt={item.name}
              width={item.logoWidth ?? 128}
              height={48}
              className="h-8 w-auto object-contain opacity-95"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
