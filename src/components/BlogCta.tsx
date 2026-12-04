import { WA_DEFAULT } from "@/lib/site";

const gold = "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)";

/** End-of-post call to action: landing-page quote form or WhatsApp. */
export function BlogCta() {
  return (
    <aside
      style={{
        marginTop: 40,
        padding: 28,
        borderRadius: 22,
        background: "linear-gradient(135deg, #FBF1DD 0%, #F7E4DA 55%, #EEE8F4 100%)",
        border: "1px solid #EADFCB",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        alignItems: "flex-start",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-cormorant)",
          fontSize: 30,
          fontWeight: 600,
          lineHeight: 1.1,
        }}
      >
        Want a jewellery website like this?
      </h2>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A4036" }}>
        Get a free quote from SparkBeta Tech. Websites start at ₹4,999 and go live in 7 days.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <a
          className="btn"
          href="/#quote"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 52,
            padding: "0 24px",
            borderRadius: 14,
            background: gold,
            color: "#FFFFFF",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Get my free quote →
        </a>
        <a
          className="btn"
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 52,
            padding: "0 22px",
            borderRadius: 14,
            background: "#1F7A4D",
            color: "#FFFFFF",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Chat on WhatsApp
        </a>
      </div>
    </aside>
  );
}
