"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { useStableReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { WorkCard as WorkCardType, WorkCardTheme } from "@/types/site";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const themeStyles: Record<WorkCardTheme, string> = {
  default: "bg-card",
  white: "bg-background",
  dark: "bg-foreground text-background",
  blue: "bg-primary text-primary-foreground",
  red: "bg-destructive text-white",
  green: "bg-secondary text-secondary-foreground",
  orange: "bg-accent text-accent-foreground",
};

type WorkCardProps = {
  item: WorkCardType;
};

export function WorkCard({ item }: WorkCardProps) {
  const reduced = useStableReducedMotion();
  const isExternal = item.external;
  const categoryLabel =
    item.category === "case-study"
      ? "케이스 스터디"
      : item.category === "side-project"
        ? "사이드 프로젝트"
        : item.category === "article"
          ? "아티클"
          : "강연 및 활동";
  const statusLabel =
    item.status === "restricted"
      ? "비공개"
      : item.status === "coming-soon"
        ? "업데이트 예정"
        : undefined;
  const ctaLabel = item.status === "restricted" ? "비공개" : item.status === "coming-soon" ? "업데이트 예정" : "자세히 보기";

  const card = (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={reduced ? undefined : { y: -4 }}
    >
      <Card className={cn("overflow-hidden rounded-[26px] border-border/80 shadow-sm", themeStyles[item.theme ?? "default"])}>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="capitalize">
              {categoryLabel}
            </Badge>
            {item.status && (
              <Badge variant="outline" className="capitalize">
                {statusLabel}
              </Badge>
            )}
          </div>
          <CardTitle className="text-3xl leading-tight tracking-tight">{item.title}</CardTitle>
          <p className="text-lg font-medium">{item.subtitle}</p>
        </CardHeader>

        <CardContent className="space-y-5">
          <p className="text-sm leading-6">{item.description}</p>

          {item.stats && item.stats.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {item.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-current/15 bg-background/20 p-3">
                  <p className="text-xs uppercase tracking-wide opacity-80">{stat.label}</p>
                  <p className="text-base font-semibold">{stat.value}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="aspect-video overflow-hidden rounded-2xl border border-current/10 bg-background/10">
            <Image
              src={item.imageSrc}
              alt={item.title}
              width={1200}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button variant="outline" className="gap-2">
            {ctaLabel}
            <Image src="/assets/jonnyczar/icons/arrow-tiny.svg" alt="arrow" width={14} height={14} />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );

  if (isExternal) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer noopener" className="block">
        {card}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block">
      {card}
    </Link>
  );
}
