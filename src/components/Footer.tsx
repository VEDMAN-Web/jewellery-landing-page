import type { CSSProperties } from "react";
import { WA_DEFAULT } from "@/lib/site";

export function Footer({ home = false }: { home?: boolean }) {
  const p = home ? "" : "/";
  const wa = WA_DEFAULT;
  return (
    <>
      <footer className="defer" style={{ padding: "40px 20px 110px", background: "#2B2118", color: "#E9DFCC" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "24px",
            fontSize: "14px",
            lineHeight: "1.7",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "240px" }}>
            <span
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "24px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              SparkBeta Tech
            </span>
            <span>CyberCity IT Park, near VIP Circle, Mota Varachha, Surat, Gujarat</span>
            <span>Mon–Sat, 9 AM–6 PM</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <a
              href="tel:+917990244083"
              style={{ color: "#F1D795", textDecoration: "none", fontWeight: "600" }}
            >
              +91 79902 44083
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              style={{ color: "#F1D795", textDecoration: "none", fontWeight: "600" }}
            >
              WhatsApp us
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", alignContent: "flex-start" }}>
            <a href={p + "#packages"} style={{ color: "#E9DFCC" }}>
              Packages
            </a>
            <a href={p + "#faq"} style={{ color: "#E9DFCC" }}>
              FAQ
            </a>
            <a href={p + "#blog"} style={{ color: "#E9DFCC" }}>
              Blog
            </a>
            <a href="/privacy" style={{ color: "#E9DFCC" }}>
              Privacy Policy
            </a>
          </div>
        </div>
        <p
          style={{
            maxWidth: "1200px",
            margin: "24px auto 0",
            paddingTop: "18px",
            borderTop: "1px solid rgba(233,223,204,0.18)",
            fontSize: "12px",
            color: "#BFB3A0",
          }}
        >
          © 2026 SparkBeta Tech. Design concepts shown are sample designs by SparkBeta Tech.
        </p>
      </footer>
    </>
  );
}
