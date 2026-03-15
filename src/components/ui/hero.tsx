"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import type { HeroContent, SocialLink } from "@/types/site";

type HeroProps = {
  hero: HeroContent;
  socials: SocialLink[];
};

export function Hero({ hero, socials }: HeroProps) {
  const reduced = useReducedMotion();

  return (
    <section className="mx-auto grid w-full max-w-[1270px] items-end gap-10 pb-2 pt-10 md:min-h-[720px] md:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-5xl text-balance font-semibold tracking-tight text-foreground text-[39px] leading-[1.03] min-[480px]:text-[44px] min-[768px]:text-[58px] min-[992px]:text-[72px] min-[1280px]:text-[80px]"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="text-lg font-medium text-muted-foreground"
        >
          {hero.subcopy}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          className="mt-1 flex items-center gap-4"
        >
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.name}
              className="rounded-full border border-transparent p-1 transition hover:border-border hover:bg-muted"
            >
              <Image
                src={social.iconSrc}
                alt={social.name}
                width={34}
                height={34}
                className="h-8 w-8 object-contain"
              />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
        className="mx-auto"
      >
        <Image
          src={hero.imageSrc}
          alt={hero.imageAlt}
          width={860}
          height={720}
          priority
          className="h-auto w-full max-w-[774px] object-contain"
        />
      </motion.div>
    </section>
  );
}
