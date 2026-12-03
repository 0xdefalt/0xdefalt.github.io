"use client";

import { useSyncExternalStore } from "react";
import { HeaderGlobalAction } from "@carbon/react";
import { Asleep, Light } from "@carbon/icons-react";
import { darkModeQuery, themeStorageKey } from "./theme";

function subscribeToTheme(onChange: () => void) {
  const media = window.matchMedia(darkModeQuery);
  const observer = new MutationObserver(onChange);

  media.addEventListener("change", onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

function isDarkMode() {
  const theme = document.documentElement.dataset.theme;
  return theme === "dark" || (!theme && window.matchMedia(darkModeQuery).matches);
}

function toggleTheme() {
  const theme = isDarkMode() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Keep the selected theme active when browser storage is unavailable.
  }
}

export function ThemeToggle({ enableLight, enableDark }: { enableLight: string; enableDark: string }) {
  const dark = useSyncExternalStore(subscribeToTheme, isDarkMode, () => false);

  return (
    <HeaderGlobalAction
      aria-label={dark ? enableLight : enableDark}
      onClick={toggleTheme}
      tooltipAlignment="end"
    >
      {dark ? <Light size={20} aria-hidden="true" /> : <Asleep size={20} aria-hidden="true" />}
    </HeaderGlobalAction>
  );
}
