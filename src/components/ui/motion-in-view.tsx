"use client";

import type { ReactNode } from "react";

import { motion } from "framer-motion";

import { useStableReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MotionInViewProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function MotionInView({
  children,
  className,
  delay = 0,
}: MotionInViewProps) {
  const reduced = useStableReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
