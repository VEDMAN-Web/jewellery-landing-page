import { reviews } from "@/content/reviews";

/** "What jewellers say": shows real reviews from src/content/reviews.ts, renders nothing while that list is empty. */
export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section
      className="defer"
      style={{ padding: "clamp(40px, 4.5cqw, 64px) 20px", background: "#FBF8F2" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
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
          What jewellers say
        </h2>
        <ul
          style={{
            margin: "0",
            padding: "0",
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "20px",
          }}
        >
          {reviews.map((r) => (
            <li
              key={`${r.name}-${r.business}`}
              className="reveal"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                padding: "24px",
                borderRadius: "20px",
                background: "#FFFFFF",
                border: "1px solid #E8DCC6",
                boxShadow: "0 8px 22px rgba(43,33,24,0.06)",
              }}
            >
              <blockquote style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#2B2118" }}>
                {r.text}
              </blockquote>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5E5346" }}>
                <strong style={{ color: "#2B2118" }}>{r.name}</strong>
                <br />
                {r.siteUrl ? (
                  <a href={r.siteUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#6B4A14", fontWeight: 600 }}>
                    {r.business}
                  </a>
                ) : (
                  r.business
                )}
                , {r.city}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
