import type { CSSProperties } from "react";
import { faqs } from "@/lib/site-data";
import { WA_DEFAULT } from "@/lib/site";

export function Faq() {
  const wa = WA_DEFAULT;
  return (
    <>
      <section className="defer"
        id="faq"
        style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#FFFFFF", scrollMarginTop: "70px" }}
      >
        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <h2
            className="reveal"
            style={{
              margin: "0",
              textAlign: "center",
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(34px, 4.2cqw, 54px)",
              fontWeight: "600",
              lineHeight: "1.08",
            }}
          >
            Questions jewellers ask us
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {faqs.map((f) => (
              <details
                key={f.q}
                className="reveal"
                style={{
                  borderRadius: "16px",
                  border: "1px solid #EADFCB",
                  background: "#FBF8F2",
                  padding: "0 20px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    padding: "18px 0",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.4",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  {f.q}
                  <svg
                    className="chev"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8A6420"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                </summary>
                <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "1.7", color: "#4A4036" }}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <p style={{ margin: "0", textAlign: "center", fontSize: "15px", color: "#5E5346" }}>
            Still have a question?{" "}
            <a href={wa} target="_blank" rel="noopener" style={{ color: "#1F6B45", fontWeight: "700" }}>
              Ask us on WhatsApp
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
