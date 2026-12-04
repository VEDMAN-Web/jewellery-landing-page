import type { CSSProperties } from "react";
import { WA_DEFAULT } from "@/lib/site";

export function FloatingCta() {
  const wa = WA_DEFAULT;
  return (
    <>
      <div style={{ position: "sticky", bottom: "0", height: "0", zIndex: "30" }}>
        <div
          className="bub"
          style={{ position: "absolute", right: "18px", display: "flex", alignItems: "center", gap: "10px" }}
        >
          <span
            className="tip hide-sm"
            style={{
              padding: "10px 14px",
              borderRadius: "14px",
              background: "#FFFFFF",
              boxShadow: "0 8px 24px rgba(43,33,24,0.16)",
              fontSize: "13px",
              fontWeight: "600",
              color: "#2B2118",
              whiteSpace: "nowrap",
            }}
          >
            Questions? Chat with us
          </span>
          <a
            className="nudge"
            href={wa}
            target="_blank"
            rel="noopener"
            aria-label="Chat with us on WhatsApp"
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#25D366",
              boxShadow: "0 10px 28px rgba(37,211,102,0.45)",
            }}
          >
            <span
              className="ring"
              style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#25D366" }}
            ></span>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              aria-hidden="true"
              style={{ position: "relative" }}
            >
              <path
                fill="#FFFFFF"
                d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"
              ></path>
            </svg>
          </a>
        </div>
        <div
          className="only-sm"
          style={{
            position: "absolute",
            left: "0",
            right: "0",
            bottom: "0",
            justifyContent: "center",
            padding: "10px 12px 12px",
            background: "linear-gradient(180deg, rgba(251,248,242,0) 0%, rgba(251,248,242,0.9) 45%)",
          }}
        >
          <div
            style={{
              flex: "1",
              maxWidth: "640px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              padding: "10px 10px 10px 16px",
              borderRadius: "18px",
              background: "rgba(43,33,24,0.94)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              boxShadow: "0 12px 30px rgba(43,33,24,0.3)",
            }}
          >
            <span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
              <span style={{ fontSize: "12px", color: "#D9CDB8", whiteSpace: "nowrap" }}>
                Jewellery website
              </span>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#F1D795", whiteSpace: "nowrap" }}>
                from ₹4,999
              </span>
            </span>
            <a
              className="btn"
              href="#quote"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 18px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #94692A 0%, #D9B56A 50%, #94692A 100%)",
                color: "#1A1408",
                fontSize: "15px",
                fontWeight: "700",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Get free quote →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
