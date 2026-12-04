import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** 1200x630 brand card: ivory background, gold accents, Cormorant headline. */
export async function renderOgImage(): Promise<ImageResponse> {
  const cormorant = await readFile(join(process.cwd(), "src/assets/CormorantGaramond-Bold.ttf"));
  const geist = await readFile(join(process.cwd(), "src/assets/Geist-Regular.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #FBF8F2 0%, #F3E8CC 100%)",
          color: "#2B2118",
          fontFamily: "Cormorant",
          borderTop: "14px solid #B88A3A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, color: "#8A6420" }}>
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#8A6420" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20M9 3l3 6 3-6M12 9v12" />
          </svg>
          SparkBeta Tech
        </div>
        <div style={{ fontSize: 96, lineHeight: 1.02, marginTop: 36, maxWidth: 980, display: "flex" }}>
          Premium jewellery websites &amp; Apps
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 40, fontSize: 52, color: "#6B4A14" }}>
          <span style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase" }}>Starting at</span>
          <span style={{ fontFamily: "Geist", fontWeight: 400, fontSize: 56 }}>₹4,999</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [
        { name: "Cormorant", data: cormorant, weight: 700, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
      ] },
  );
}
