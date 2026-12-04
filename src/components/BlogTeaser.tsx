import type { CSSProperties } from "react";
import Link from "next/link";
import { findPost } from "@/content/posts";
import { posts } from "@/lib/site-data";

export function BlogTeaser() {
  return (
    <>
      <section className="defer"
        id="blog"
        style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#FBF8F2", scrollMarginTop: "70px" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#8A6420",
                }}
              >
                From our blog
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
                Grow your jewellery business online
              </h2>
            </div>
            <Link
              href="/blog"
              style={{
                color: "#6B4A14",
                fontSize: "15px",
                fontWeight: "700",
                textDecoration: "none",
                padding: "12px 0",
              }}
            >
              All articles →
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "22px",
            }}
          >
            {posts.map((b) => (
              <Link
                key={b.href}
                className="reveal lift"
                href={b.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "20px",
                  overflow: "hidden",
                  background: "#FFFFFF",
                  border: "1px solid #EADFCB",
                  textDecoration: "none",
                  color: "#2B2118",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 9",
                    background: b.bg,
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "18px",
                    boxSizing: "border-box",
                  }}
                >
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={b.ink}
                    strokeWidth="0.6"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      opacity: "0.55",
                    }}
                  >
                    <path d="M6 3h12l4 6-10 12L2 9z"></path>
                    <path d="M2 9h20M9 3l3 6 3-6M12 9v12M6 3l3 6M18 3l-3 6"></path>
                  </svg>
                  <span
                    style={{
                      position: "relative",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.85)",
                      fontSize: "11px",
                      fontWeight: "700",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#6B4A14",
                    }}
                  >
                    {b.cat}
                  </span>
                </div>
                <div
                  style={{
                    padding: "20px 22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "25px",
                      fontWeight: "600",
                      lineHeight: "1.15",
                    }}
                  >
                    {b.t}
                  </h3>
                  <p
                    style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#4A4036", flex: "1" }}
                  >
                    {b.d}
                  </p>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#6B4A14" }}>
                    {findPost(b.href.split("/").pop() ?? "")?.readTime ?? b.time} · Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
