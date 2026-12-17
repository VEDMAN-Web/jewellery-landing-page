import { customPackage, type CustomModule } from "@/lib/site-data";

const ICONS: Record<CustomModule["icon"], string[]> = {
  factory: [
    "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
    "M17 18h1",
    "M12 18h1",
    "M7 18h1",
  ],
  stock: [
    "M3 7V5a2 2 0 0 1 2-2h2",
    "M17 3h2a2 2 0 0 1 2 2v2",
    "M21 17v2a2 2 0 0 1-2 2h-2",
    "M7 21H5a2 2 0 0 1-2-2v-2",
    "M8 7v10",
    "M12 7v10",
    "M17 7v10",
  ],
  billing: [
    "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
    "M8 8h8",
    "M8 12h8",
    "M8 16h5",
  ],
  online: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M2 12h20", "M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"],
  owner: ["M3 3v18h18", "M18 17V9", "M13 17V5", "M8 17v-3"],
  how: [
    "M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14",
    "m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
    "m2 13 6 6",
  ],
};

function Icon({ name }: { name: CustomModule["icon"] }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#6B4A14"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name].map((d) => (
        <path key={d} d={d}></path>
      ))}
    </svg>
  );
}

export function CustomPackage() {
  const c = customPackage;
  return (
    <div
      className="reveal"
      style={{
        padding: "clamp(20px, 3cqw, 32px)",
        borderRadius: "24px",
        background: "#FFFDF8",
        border: "2px solid #B88A3A",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", alignItems: "stretch" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
          <span
            style={{
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#8A6420",
            }}
          >
            {c.label}
          </span>
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(28px, 3cqw, 36px)",
              fontWeight: "600",
              lineHeight: "1.08",
            }}
          >
            {c.name}
          </h3>
          <p style={{ margin: "0", fontSize: "15px", color: "#5E5346", lineHeight: "1.55" }}>{c.line}</p>
          <p
            style={{
              margin: "4px 0 0",
              padding: "10px 14px",
              borderRadius: "12px",
              background: "#F3E9D6",
              fontSize: "14px",
              color: "#5E5346",
              lineHeight: "1.5",
            }}
          >
            <strong style={{ color: "#6B4A14" }}>Best for</strong> {c.bestFor}
          </p>
        </div>
        <div
          style={{
            flex: "1 1 260px",
            padding: "20px",
            borderRadius: "18px",
            background: "#FFFFFF",
            border: "1px solid #EADFCB",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "36px",
              fontWeight: "700",
              color: "#6B4A14",
              lineHeight: "1",
            }}
          >
            {c.price}
          </span>
          <span style={{ fontSize: "13px", color: "#5E5346" }}>{c.priceNote}</span>
          <a
            href={c.ctaHref}
            target="_blank"
            rel="noopener"
            style={{
              marginTop: "6px",
              width: "100%",
              maxWidth: "280px",
              minHeight: "48px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              borderRadius: "999px",
              background: "#1F6B45",
              color: "#FFFFFF",
              fontSize: "15px",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
              <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35ZM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.47 9.46Zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.73.65 12c0 2 .52 3.96 1.52 5.69L.55 23.37l5.82-1.52a11.4 11.4 0 0 0 5.67 1.44h.01c6.28 0 11.39-5.1 11.39-11.37 0-3.04-1.18-5.9-3.34-8.05Z" />
            </svg>
            {c.cta}
          </a>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "14px",
        }}
      >
        {c.modules.map((m) => (
          <div
            key={m.t}
            style={{
              padding: "16px 18px",
              borderRadius: "16px",
              background: m.icon === "how" ? "#F3E9D6" : "#FFFFFF",
              border: "1px solid #EADFCB",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{
                  flexShrink: "0",
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: m.icon === "how" ? "#FFFFFF" : "#F3E9D6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={m.icon} />
              </span>
              <h4 style={{ margin: "0", fontSize: "16px", fontWeight: "700" }}>{m.t}</h4>
            </div>
            <ul
              style={{
                margin: "0",
                padding: "0 0 0 18px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                fontSize: "14px",
                lineHeight: "1.5",
                color: "#3E352C",
              }}
            >
              {m.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
