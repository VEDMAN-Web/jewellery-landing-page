import type { CSSProperties } from "react";

export function Header({ home = false }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <>
      <header
        style={{
          position: "sticky",
          top: "0",
          zIndex: "30",
          background: "rgba(251,248,242,0.82)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid #EADFCB",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <a
            href={p + "#top"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "#2B2118",
              minWidth: "0",
            }}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8A6420"
              strokeWidth="1.5"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ flexShrink: "0" }}
            >
              <path d="M6 3h12l4 6-10 12L2 9z"></path>
              <path d="M2 9h20M9 3l3 6 3-6M12 9v12"></path>
            </svg>
            <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.1" }}>
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "24px",
                  fontWeight: "700",
                  whiteSpace: "nowrap",
                }}
              >
                SparkBeta Tech
              </span>
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#8A6420",
                  fontWeight: "600",
                  whiteSpace: "nowrap",
                }}
              >
                Jewellery Website Studio
              </span>
            </span>
          </a>
          <nav
            className="hide-sm"
            aria-label="Main"
            style={{ display: "flex", gap: "26px", fontSize: "14px", fontWeight: "600" }}
          >
            <a href={p + "#work"} style={{ color: "#2B2118", textDecoration: "none", padding: "12px 0" }}>
              Our work
            </a>
            <a href={p + "#packages"} style={{ color: "#2B2118", textDecoration: "none", padding: "12px 0" }}>
              Packages
            </a>
            <a href={p + "#faq"} style={{ color: "#2B2118", textDecoration: "none", padding: "12px 0" }}>
              FAQ
            </a>
            <a href={p + "#blog"} style={{ color: "#2B2118", textDecoration: "none", padding: "12px 0" }}>
              Blog
            </a>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <a
              className="hide-sm"
              href="tel:+917990244083"
              style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#6B4A14",
                textDecoration: "none",
                whiteSpace: "nowrap",
                padding: "12px 4px",
              }}
            >
              +91 79902 44083
            </a>
            <a
              className="btn"
              href={p + "#quote"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "0 18px",
                borderRadius: "999px",
                background: "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: "700",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Free quote
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
