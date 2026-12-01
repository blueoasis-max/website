"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * A tab list that follows the address hash: /pricing#video or /services#web opens that tab (on load and
 * when a link on the page changes the hash), and choosing a tab updates the hash without adding history
 * entries, so the address can be shared. `scrollTargetId` is scrolled into view when a hash opens a tab.
 */
export function useHashTab(ids: readonly string[], scrollTargetId?: string) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const i = ids.indexOf(window.location.hash.slice(1));
      if (i < 0) return;
      setActive(i);
      if (scroll && scrollTargetId) {
        requestAnimationFrame(() => document.getElementById(scrollTargetId)?.scrollIntoView({ block: "start" }));
      }
    };
    fromHash(true);
    const onHash = () => fromHash(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [ids, scrollTargetId]);

  const choose = useCallback(
    (i: number) => {
      setActive(i);
      const id = ids[i];
      if (id && window.location.hash !== `#${id}`) {
        window.history.replaceState(window.history.state, "", `#${id}`);
      }
    },
    [ids],
  );

  return [active, choose] as const;
}
