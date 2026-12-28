"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    twttr?: {
      widgets: {
        load: (element?: HTMLElement | HTMLElement[]) => void;
      };
    };
  }
}

const SCRIPT_ID = "twitter-widgets-script";
const SCRIPT_SRC = "https://platform.twitter.com/widgets.js";

function loadTwitterWidgets() {
  if (window.twttr?.widgets) {
    window.twttr.widgets.load();
    return;
  }

  if (document.getElementById(SCRIPT_ID)) return;

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = SCRIPT_SRC;
  script.async = true;
  script.onload = () => window.twttr?.widgets.load();
  document.body.appendChild(script);
}

/**
 * Loads X's widgets.js once and re-scans the page after client-side
 * navigations so tweet blockquotes on the new page get hydrated.
 */
const TwitterWidgets = () => {
  const pathname = usePathname();

  useEffect(() => {
    loadTwitterWidgets();
  }, [pathname]);

  return null;
};

export default TwitterWidgets;
