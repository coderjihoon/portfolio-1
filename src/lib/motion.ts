"use client";

import { useSyncExternalStore } from "react";

import { useReducedMotion } from "framer-motion";

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function useHasHydrated() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

export function useStableReducedMotion() {
  const prefersReducedMotion = useReducedMotion();
  const hasHydrated = useHasHydrated();

  return hasHydrated && prefersReducedMotion;
}
