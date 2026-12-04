import type { CSSProperties } from "react";
import { LeadForm } from "./LeadForm";

export function Hero() {
  return (
    <>
      <section
        id="top"
        style={{
          background:
            "radial-gradient(ellipse at 8% 0%, #F7E4DA 0%, rgba(247,228,218,0) 45%), radial-gradient(ellipse at 96% 20%, #F3E8CC 0%, rgba(243,232,204,0) 50%), radial-gradient(ellipse at 50% 100%, #ECE6F3 0%, rgba(236,230,243,0) 45%), #FBF8F2",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "clamp(24px, 3.5cqw, 48px) 20px clamp(32px, 4cqw, 52px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: "1 1 520px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <span
              className="a-up"
              style={{
                alignSelf: "flex-start",
                padding: "7px 14px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.8)",
                border: "1px solid #E6D6B5",
                fontSize: "12px",
                fontWeight: "600",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#6B4A14",
              }}
            >
              For jewellers, diamond traders &amp; bridal showrooms
            </span>
            <h1
              className="a-up d1"
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontWeight: "600",
                fontSize: "clamp(40px, 4.8cqw, 66px)",
                lineHeight: "1.04",
                letterSpacing: "-0.01em",
              }}
            >
              Premium jewellery websites &amp; Apps
            </h1>
            <p
              className="a-up d1"
              style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "10px" }}
            >
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgb(94, 83, 70)",
                }}
              >
                Starting at
              </span>
              <span
                className="shine"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(46px, 4.8cqw, 64px)",
                  fontWeight: "700",
                  lineHeight: "1",
                  background:
                    "linear-gradient(100deg, rgb(107, 74, 20) 0%, rgb(168, 123, 44) 30%, rgb(232, 201, 126) 45%, rgb(168, 123, 44) 60%, rgb(107, 74, 20) 100%) text",
                  color: "transparent",
                }}
              >
                ₹4,999
              </span>
            </p>
            <p
              className="a-up d2"
              style={{
                margin: "0",
                fontSize: "17px",
                lineHeight: "1.6",
                color: "#4A4036",
                maxWidth: "540px",
              }}
            >
              Look as trusted online as you are in your showroom. Mobile-ready design, WhatsApp enquiries
              built in, and your website live in 7 days.
            </p>
            <span
              className="a-up d2"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                borderRadius: "12px",
                background: "#FFF7E6",
                border: "1px dashed #C9A04A",
                fontSize: "13px",
                fontWeight: "600",
                color: "#6B4A14",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8A6420"
                strokeWidth="1.8"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3h12l4 6-10 12L2 9z"></path>
              </svg>
              Costs less than half a gram of gold
            </span>
            <ul
              className="a-up d3"
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "10px 20px",
                fontSize: "15px",
                fontWeight: "600",
              }}
            >
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6420"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                Built only for jewellery brands
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6420"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                Pay 35% now, rest after approval
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6420"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                Free support up to 6 months
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A6420"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                Team of 54 in Surat
              </li>
            </ul>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
