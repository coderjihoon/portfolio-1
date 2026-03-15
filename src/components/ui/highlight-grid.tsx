import Image from "next/image";
import Link from "next/link";

import type { HighlightItem } from "@/types/site";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionInView } from "@/components/ui/motion-in-view";

type HighlightGridProps = {
  items: HighlightItem[];
};

export function HighlightGrid({ items }: HighlightGridProps) {
  return (
    <section className="bg-muted/60 py-10 sm:py-12">
      <div className="mx-auto grid w-full max-w-[1424px] gap-5 px-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <MotionInView key={item.id} delay={index * 0.03}>
            <Card className="h-full rounded-2xl border-border/80 bg-background/80 shadow-none transition-transform duration-200 hover:-translate-y-1">
              <CardHeader className="space-y-4">
                <Image src={item.iconSrc} alt={item.title} width={56} height={56} className="h-12 w-auto object-contain" />
                <CardTitle className="text-[28px] leading-[1.1] tracking-tight">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
              </CardContent>
              <CardFooter>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/90 transition hover:text-foreground"
                  >
                    See more
                    <Image src="/assets/jonnyczar/icons/arrow-tiny.svg" alt="arrow" width={16} height={16} />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/90 transition hover:text-foreground"
                  >
                    See more
                    <Image src="/assets/jonnyczar/icons/arrow-tiny.svg" alt="arrow" width={16} height={16} />
                  </Link>
                )}
              </CardFooter>
            </Card>
          </MotionInView>
        ))}
      </div>
    </section>
  );
}
