import type { CSSProperties } from "react";
import { steps } from "@/lib/site-data";

export function HowItWorks() {
  return (
    <>
      <section className="defer"
        style={{
          padding: "clamp(40px, 4.5cqw, 64px) 20px",
          background:
            "radial-gradient(ellipse at 85% 0%, #F7E4DA 0%, rgba(247,228,218,0) 50%), radial-gradient(ellipse at 0% 100%, #ECE6F3 0%, rgba(236,230,243,0) 45%), #FBF8F2",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              textAlign: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#8A6420",
              }}
            >
              No risk, no hassle
            </span>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(34px, 4.2cqw, 54px)",
                fontWeight: "600",
                lineHeight: "1.08",
              }}
            >
              You approve every step
            </h2>
          </div>
          <ol
            style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "18px",
            }}
          >
            {steps.map((s) => (
              <li
                key={s.n}
                className="reveal lift"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "24px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.7)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.95)",
                  boxShadow: "0 10px 30px rgba(107,74,20,0.08)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "44px",
                    fontWeight: "700",
                    lineHeight: "1",
                    color: "#8A6420",
                  }}
                >
                  {s.n}
                </span>
                <span style={{ fontSize: "17px", fontWeight: "700" }}>{s.t}</span>
                <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#4A4036" }}>{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
