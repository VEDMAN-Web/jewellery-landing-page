"use client";

import { useEffect, useState } from "react";
import { WA_DEFAULT } from "@/lib/site";

const buttonBase = {
  flex: "1 1 0",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  minHeight: "48px",
  padding: "0 12px",
  borderRadius: "12px",
  fontSize: "15px",
  fontWeight: "700",
  textDecoration: "none",
  whiteSpace: "nowrap",
} as const;

/** Mobile-only bottom bar: WhatsApp + Get free quote. Slides away while the quote form is on screen. */
export function MobileQuoteBar() {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("quote");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry?.isIntersecting ?? false));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className="only-sm"
        style={{
          position: "absolute",
          left: "0",
          right: "0",
          bottom: "0",
          justifyContent: "center",
          padding: "10px 12px calc(12px + env(safe-area-inset-bottom))",
          background: "linear-gradient(180deg, rgba(251,248,242,0) 0%, rgba(251,248,242,0.9) 45%)",
          transform: formVisible ? "translateY(100%)" : "none",
          opacity: formVisible ? 0 : 1,
          visibility: formVisible ? "hidden" : "visible",
          pointerEvents: formVisible ? "none" : "auto",
          transition: "transform 250ms ease, opacity 250ms ease, visibility 0s linear " + (formVisible ? "250ms" : "0s"),
        }}
      >
        <div style={{ flex: "1", maxWidth: "640px", display: "flex", gap: "10px" }}>
          <a
            className="btn"
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener"
            style={{ ...buttonBase, background: "#25D366", color: "#06361B", boxShadow: "0 8px 20px rgba(37,211,102,0.35)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"
              />
            </svg>
            WhatsApp
          </a>
          <a
            className="btn"
            href="#quote"
            style={{
              ...buttonBase,
              background: "linear-gradient(135deg, #94692A 0%, #D9B56A 50%, #94692A 100%)",
              color: "#1A1408",
              boxShadow: "0 8px 20px rgba(107,74,20,0.3)",
            }}
          >
            Get free quote
          </a>
        </div>
      </div>
    </>
  );
}
