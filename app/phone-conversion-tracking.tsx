"use client";

import { useEffect } from "react";

/**
 * Tracks clicks on the site's phone and WhatsApp links.
 * The Google Ads base tag is loaded once in app/layout.tsx.
 */
export default function PhoneConversionTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || typeof window.gtag !== "function") return;

      const href = link.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        // Wait for the conversion callback before opening the phone app,
        // with a timeout fallback so the call link always remains usable.
        event.preventDefault();

        let navigated = false;
        const continueToCall = () => {
          if (navigated) return;
          navigated = true;
          window.location.href = link.href;
        };

        window.gtag("event", "conversion", {
          send_to: "AW-18630120382/DdAdCMPM-s0dEL6nxLNF",
          value: 1.0,
          currency: "EUR",
          event_callback: continueToCall,
        });

        window.setTimeout(continueToCall, 1200);
        return;
      }

      const isWhatsApp =
        href.includes("wa.me/") ||
        href.includes("api.whatsapp.com/") ||
        href.startsWith("whatsapp://");

      if (isWhatsApp) {
        // Keep the link's normal navigation (including target="_blank").
        // Beacon transport helps the conversion request survive navigation.
        window.gtag("event", "conversion", {
          send_to: "AW-18630120382/HdtSCOaygc4dEL6nxLNF",
          value: 1.0,
          currency: "EUR",
          transport_type: "beacon",
        });
      }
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
