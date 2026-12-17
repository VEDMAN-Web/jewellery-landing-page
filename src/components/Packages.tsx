import type { CSSProperties } from "react";
import { plans, freebies } from "@/lib/site-data";
import { DOMAIN_HOSTING_RANGE, WA_APP_QUOTE } from "@/lib/site";
import { PackageButton } from "./PackageButton";
import { CustomPackage } from "./CustomPackage";

export function Packages() {
  return (
    <>
      <section className="defer"
        id="packages"
        style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#FFFFFF", scrollMarginTop: "70px" }}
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
              One-time price · No monthly fees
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
              Choose your package
            </h2>
            <p
              style={{
                margin: "0",
                fontSize: "16px",
                color: "#5E5346",
                maxWidth: "620px",
                lineHeight: "1.6",
              }}
            >
              Pay 35% to start. Pay the rest only after you approve your website.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "24px",
              alignItems: "start",
            }}
          >
            {plans.map((p) => (
              <div
                key={p.name}
                className={p.cls}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  padding: "32px 26px 28px",
                  borderRadius: "24px",
                  background: p.bg,
                  border: p.border,
                  boxShadow: p.shadow,
                }}
              >
                {p.featured && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-15px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      padding: "7px 16px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontWeight: "700",
                      letterSpacing: "0.1em",
                      whiteSpace: "nowrap",
                      boxShadow: "0 6px 16px rgba(107,74,20,0.3)",
                    }}
                  >
                    ★ RECOMMENDED
                  </span>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "32px",
                      fontWeight: "600",
                      lineHeight: "1",
                    }}
                  >
                    {p.name}
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", color: "#5E5346", lineHeight: "1.5" }}>
                    {p.forWho}
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "50px",
                        fontWeight: "700",
                        color: "#6B4A14",
                        lineHeight: "1",
                      }}
                    >
                      {p.price}
                    </span>
                    <span style={{ fontSize: "13px", color: "#5E5346", fontWeight: "600" }}>one-time</span>
                  </span>
                  <span style={{ fontSize: "13px", color: "#5E5346" }}>{p.perDay}</span>
                </div>
                <div
                  style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}
                >
                  <div
                    style={{
                      padding: "10px 12px",
                      borderRadius: "12px",
                      background: "#F3E9D6",
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#6B4A14",
                      }}
                    >
                      Free support
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "700" }}>{p.support}</span>
                  </div>
                  <div
                    style={{
                      padding: "10px 12px",
                      borderRadius: "12px",
                      background: "#F3E9D6",
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#6B4A14",
                      }}
                    >
                      Ready in
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "700" }}>{p.days}</span>
                  </div>
                </div>
                <PackageButton p={p} />
                <div style={{ height: "1px", background: "#EADFCB" }}></div>
                <ul
                  style={{
                    margin: "0",
                    padding: "0",
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "11px",
                  }}
                >
                  {p.items.map((li) => (
                    <li
                      key={li.t}
                      style={{
                        display: "flex",
                        gap: "10px",
                        fontSize: "14px",
                        lineHeight: "1.5",
                        color: li.ink,
                      }}
                    >
                      {li.ok && (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#8A6420"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flexShrink: "0", marginTop: "2px" }}
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5"></path>
                        </svg>
                      )}
                      {li.no && (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#9A918A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          style={{ flexShrink: "0", marginTop: "2px" }}
                          aria-label="Not included"
                          role="img"
                        >
                          <path d="M18 6 6 18M6 6l12 12"></path>
                        </svg>
                      )}
                      <span style={{ fontWeight: li.weight }}>{li.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <CustomPackage />

          <div
            className="reveal"
            style={{
              padding: "26px",
              borderRadius: "22px",
              background: "linear-gradient(135deg, #FBF1DD 0%, #F7E4DA 55%, #EEE8F4 100%)",
              border: "1px solid #EADFCB",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "28px",
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              Free with every package
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: "10px 20px",
              }}
            >
              {freebies.map((fb) => (
                <span
                  key={fb}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  <span
                    style={{
                      flexShrink: "0",
                      width: "26px",
                      height: "26px",
                      borderRadius: "50%",
                      background: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B4A14"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </span>
                  {fb}
                </span>
              ))}
            </div>
            <p style={{ margin: "0", textAlign: "center", fontSize: "13px", color: "#5E5346" }}>
              You own your website · Domain &amp; hosting: approx {DOMAIN_HOSTING_RANGE} per year, billed at
              actual cost · Upgrade anytime, pay only the difference
            </p>
          </div>
          <p style={{ margin: "0", textAlign: "center", fontSize: "14px", color: "#5E5346" }}>
            Need a mobile app?{" "}
            <a href={WA_APP_QUOTE} target="_blank" rel="noopener" style={{ color: "#1F6B45", fontWeight: 700 }}>
              Ask us for a custom quote
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
