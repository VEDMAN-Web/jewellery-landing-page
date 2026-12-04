import { WA_DEFAULT } from "@/lib/site";
import { MobileQuoteBar } from "./MobileQuoteBar";

export function FloatingCta() {
  const wa = WA_DEFAULT;
  return (
    <>
      {/* Keeps the end of the page clear of the mobile bar (10px top + 48px button + 12px bottom + safe area). */}
      <div className="only-sm" aria-hidden="true" style={{ height: "calc(70px + env(safe-area-inset-bottom))" }} />
      <div style={{ position: "sticky", bottom: "0", height: "0", zIndex: "30" }}>
        <div
          className="bub hide-sm"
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
        <MobileQuoteBar />
      </div>
    </>
  );
}
