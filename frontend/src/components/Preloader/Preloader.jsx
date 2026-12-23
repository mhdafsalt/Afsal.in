"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "./Preloader.css";

const NAME_TEXT = "MOHAMMED AFSAL";
const NAME_CHARS = Array.from(NAME_TEXT);
const MIN_HOLD_MS = 2300;
const MAX_WAIT_MS = 3100;
const EXIT_DURATION_MS = 1300;
const REDUCED_HOLD_MS = 350;
const REDUCED_EXIT_MS = 300;
const PANEL_INDICES = [0, 1, 2, 3, 4];

export default function Preloader() {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/Admin"));

  const [phase, setPhase] = useState(isAdminRoute ? "done" : "intro");
  const isActive = !isAdminRoute && phase !== "done";

  // Lock background scrolling continuously while the preloader is active
  useEffect(() => {
    if (!isActive) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isActive]);

  // StrictMode-safe animation lifecycle: intro -> exiting -> done
  useEffect(() => {
    if (isAdminRoute || phase === "done") return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (phase === "intro") {
      let minElapsed = false;
      let pageLoaded = document.readyState === "complete";
      let exited = false;

      const triggerExit = () => {
        if (exited) return;
        exited = true;
        setPhase("exiting");
      };

      const handleWindowLoad = () => {
        pageLoaded = true;
        if (minElapsed) {
          triggerExit();
        }
      };

      if (!pageLoaded) {
        window.addEventListener("load", handleWindowLoad, { once: true });
      }

      const minTimer = window.setTimeout(
        () => {
          minElapsed = true;
          if (pageLoaded || prefersReducedMotion) {
            triggerExit();
          }
        },
        prefersReducedMotion ? REDUCED_HOLD_MS : MIN_HOLD_MS
      );

      // Failsafe cap so the preloader never gets stuck on slow assets
      const maxTimer = window.setTimeout(
        triggerExit,
        prefersReducedMotion ? REDUCED_HOLD_MS + 100 : MAX_WAIT_MS
      );

      return () => {
        window.clearTimeout(minTimer);
        window.clearTimeout(maxTimer);
        window.removeEventListener("load", handleWindowLoad);
      };
    }

    if (phase === "exiting") {
      const unmountTimer = window.setTimeout(
        () => setPhase("done"),
        prefersReducedMotion ? REDUCED_EXIT_MS : EXIT_DURATION_MS
      );

      return () => {
        window.clearTimeout(unmountTimer);
      };
    }
  }, [isAdminRoute, phase]);

  if (!isActive) {
    return null;
  }

  return (
    <div
      className={`preloader-root${phase === "exiting" ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Mohammed Afsal portfolio"
    >
      <div className="preloader-panels" aria-hidden="true">
        {PANEL_INDICES.map((index) => (
          <div
            key={index}
            className={`preloader-panel preloader-panel-${index}`}
          />
        ))}
      </div>

      <div className="preloader-text-wrap">
        <span className="preloader-name" aria-label={NAME_TEXT}>
          {NAME_CHARS.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`preloader-char${char === " " ? " preloader-char-space" : ""}`}
              style={{ "--char-index": index }}
              aria-hidden="true"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
