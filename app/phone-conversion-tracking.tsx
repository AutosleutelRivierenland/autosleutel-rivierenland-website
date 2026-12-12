"use client";

import { useEffect } from "react";

/**
 * Tracks click-to-call conversions for every telephone link on the site.
 * The base Google Ads gtag is loaded once in app/layout.tsx.
 */
export default function PhoneConversionTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (!link) return;

      const destination = link.href;
      if (typeof window.gtag !== "function") return;

      event.preventDefault();

      let navigated = false;
      const continueToCall = () => {
        if (navigated) return;
        navigated = true;
        window.location.href = destination;
      };

      window.gtag("event", "conversion", {
        send_to: "AW-18630120382/a1sHCIaa4sodEL6nxLNF",
        value: 1.0,
        currency: "EUR",
        event_callback: continueToCall,
      });

      // Do not block the phone link if Google's callback is delayed or unavailable.
      window.setTimeout(continueToCall, 1500);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}

declare global {
  interface Window {
    gtag?: (
      command: string,
      action: string,
      parameters?: Record<string, unknown>
    ) => void;
  }
}
