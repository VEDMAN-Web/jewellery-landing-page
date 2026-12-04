import type { CSSProperties } from "react";
import { WA_DEFAULT } from "@/lib/site";

export function FinalCta() {
  const wa = WA_DEFAULT;
  return (
    <>
      <section className="defer"
        style={{
          padding: "clamp(40px, 4.5cqw, 64px) 20px",
          background: "linear-gradient(135deg, #F7E4DA 0%, #F3E8CC 50%, #ECE6F3 100%)",
        }}
      >
        <div
          className="reveal"
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "clamp(32px, 5cqw, 60px) 24px",
            borderRadius: "28px",
            background: "rgba(255,255,255,0.64)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.95)",
            boxShadow: "0 24px 60px rgba(107,74,20,0.12)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(34px, 4.2cqw, 54px)",
              fontWeight: "600",
              lineHeight: "1.08",
            }}
          >
            Your next customer is searching for you right now.
          </h2>
          <p style={{ margin: "0", fontSize: "17px", color: "#4A4036" }}>
            Make sure they find a brand they can trust. From ₹4,999, live in 7 days.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            <a
              className="btn"
              href="#quote"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "56px",
                padding: "0 30px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: "700",
                textDecoration: "none",
                boxShadow: "0 10px 24px rgba(107,74,20,0.28)",
              }}
            >
              Get my free quote →
            </a>
            <a
              className="btn"
              href={wa}
              target="_blank"
              rel="noopener"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "56px",
                padding: "0 24px",
                borderRadius: "14px",
                background: "#1F7A4D",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"></path>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
