"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "./theme-script";

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function hasSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function ThemeToggle() {
  // null on the server: the real theme is only known in the browser.
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);
  const cordRef = useRef<HTMLButtonElement>(null);
  const beadRef = useRef<HTMLSpanElement>(null);

  // Swap the browser-tab icon to match: a light tile on light, a dark tile on dark.
  useEffect(() => {
    if (theme === null) return;
    document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
      link.type = "image/png";
      link.href = `/icons/favicon-${theme}.png`;
    });
  }, [theme]);

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (!hasSavedTheme()) {
        document.documentElement.dataset.theme = event.matches ? "dark" : "light";
      }
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function pull() {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
    };

    // Restart the tug animation on every pull.
    const cord = cordRef.current;
    if (cord) {
      cord.classList.remove("is-pulled");
      void cord.offsetWidth;
      cord.classList.add("is-pulled");
    }

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bead = beadRef.current?.getBoundingClientRect();
    if (reduceMotion || !bead || !document.startViewTransition) {
      apply();
      return;
    }

    // The new theme spreads out from the bead like light from a lamp.
    const x = bead.left + bead.width / 2;
    const y = bead.top + bead.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // The class scopes the circular-reveal CSS to theme switches, so page
    // navigations keep their own view transitions.
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(apply);
    transition.finished.finally(() => root.classList.remove("theme-switching"));
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }

  const label =
    theme === null ? "Toggle theme" : theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      ref={cordRef}
      type="button"
      className="theme-cord"
      onClick={pull}
      onAnimationEnd={(event) => event.currentTarget.classList.remove("is-pulled")}
      aria-label={label}
      title={label}
    >
      <span className="theme-cord-line" aria-hidden="true" />
      <span className="theme-cord-bead" ref={beadRef} aria-hidden="true" />
    </button>
  );
}
