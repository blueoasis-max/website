"use client";

import { useLayoutEffect } from "react";
import { applyThemeToDocument, useResolvedTheme, useThemePref } from "@/lib/use-theme";

/**
 * Keeps <html> in step with Lagos time and the visitor's theme choice after the
 * inline <head> script has set the first paint. Renders nothing.
 */
export function ThemeController() {
  const theme = useResolvedTheme();
  const pref = useThemePref();

  useLayoutEffect(() => {
    if (theme) applyThemeToDocument(theme, pref);
  }, [theme, pref]);

  return null;
}
