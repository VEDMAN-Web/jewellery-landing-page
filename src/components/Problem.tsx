import type { CSSProperties } from "react";
import { problems } from "@/lib/site-data";

export function Problem() {
  return (
    <>
      <section className="defer" style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#FFFFFF" }}>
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
              Why it matters
            </span>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(34px, 4.2cqw, 54px)",
                fontWeight: "600",
                lineHeight: "1.08",
                maxWidth: "820px",
              }}
            >
              Buyers judge your jewellery by your website, before they ever see a piece.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "20px",
            }}
          >
            {problems.map((pr) => (
              <div
                key={pr.n}
                className="reveal lift"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "26px",
                  borderRadius: "20px",
                  background: "#FBF8F2",
                  border: "1px solid #EADFCB",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "40px",
                    fontWeight: "700",
                    lineHeight: "1",
                    color: "#B88A3A",
                  }}
                >
                  {pr.n}
                </span>
                <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "700" }}>{pr.t}</h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.65", color: "#4A4036" }}>{pr.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
