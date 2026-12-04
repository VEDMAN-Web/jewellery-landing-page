import type { CSSProperties } from "react";
import { stats } from "@/lib/site-data";

export function WhyUs() {
  return (
    <>
      <section className="defer" style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#2B2118", color: "#F3E9D6" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div
            className="reveal"
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#E3C27A",
              }}
            >
              Who builds your website
            </span>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(34px, 4.2cqw, 54px)",
                fontWeight: "600",
                lineHeight: "1.08",
                color: "#FFFFFF",
              }}
            >
              A real team in Surat. Meet us anytime.
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "#D9CDB8" }}>
              SparkBeta Tech is a web and app studio at CyberCity IT Park, Surat, right in the diamond city.
              No middlemen, no freelancers who disappear: the same team designs, builds and supports your
              website.
            </p>
            <a
              className="btn"
              href="https://maps.google.com/?q=CyberCity+IT+Park+Surat"
              target="_blank"
              rel="noopener"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                minHeight: "48px",
                padding: "0 20px",
                borderRadius: "999px",
                border: "1px solid #E3C27A",
                color: "#F1D795",
                fontSize: "14px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
                <circle cx="12" cy="9.5" r="2.5"></circle>
              </svg>
              Visit our office · Mon–Sat, 9–6
            </a>
          </div>
          <div
            style={{
              flex: "1 1 460px",
              minWidth: "0",
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "14px",
            }}
          >
            {stats.map((st) => (
              <div
                key={st.l}
                className="reveal"
                style={{
                  padding: "22px",
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(227,194,122,0.25)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "clamp(34px, 3.6cqw, 46px)",
                    fontWeight: "700",
                    lineHeight: "1",
                    color: "#F1D795",
                  }}
                >
                  {st.v}
                </span>
                <span style={{ fontSize: "14px", color: "#D9CDB8" }}>{st.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
