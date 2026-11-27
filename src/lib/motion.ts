"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MOTION_STORAGE_KEY as STORAGE_KEY } from "@/lib/motion-script";

const CHANGE_EVENT = "bo:motion-change";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function readPaused(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "paused";
  } catch {
    return false;
  }
}

function subscribePaused(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const readReduced = () => window.matchMedia(REDUCED_QUERY).matches;
const serverFalse = () => false;

export function applyMotionAttribute(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
}

export function useMotionPreference() {
  const paused = useSyncExternalStore(subscribePaused, readPaused, serverFalse);
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, serverFalse);

  const setPaused = useCallback((next: boolean) => {
    try {
      if (next) localStorage.setItem(STORAGE_KEY, "paused");
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    applyMotionAttribute(next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { paused, reduced, motionAllowed: !paused && !reduced, setPaused };
}
