"use client";

import { useEffect } from "react";
import { track } from "@/lib/pixel";

/** Meta Pixel `Contact` on any WhatsApp link click, and `ViewContent` once when Packages scroll into view. */
export function PixelEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]')) track("Contact");
    };
    document.addEventListener("click", onClick);

    const packages = document.getElementById("packages");
    let observer: IntersectionObserver | undefined;
    if (packages) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          track("ViewContent", { content_name: "Packages" });
          observer?.disconnect();
        }
      });
      observer.observe(packages);
    }

    return () => {
      document.removeEventListener("click", onClick);
      observer?.disconnect();
    };
  }, []);

  return null;
}
