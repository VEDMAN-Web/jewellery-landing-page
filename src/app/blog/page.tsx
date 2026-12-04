import type { Metadata } from "next";
import Link from "next/link";
import { Article } from "@/components/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/Shell";
import { blogPosts } from "@/content/posts";
import { breadcrumbLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";

const TITLE = `Jewellery Business Blog | ${SITE_NAME}`;
const DESCRIPTION = "Practical guides for Indian jewellers: website must-haves, showing BIS hallmark and HUID, and jewellery photography on a phone.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", locale: "en_IN", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, url: "/blog" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function BlogIndexPage() {
  return (
    <Shell>
      <Article>
        <h1 style={{ margin: "0 0 12px", fontFamily: "var(--font-cormorant)", fontSize: "clamp(38px, 5cqw, 54px)", fontWeight: 600, lineHeight: 1.08 }}>
          Grow your jewellery business online
        </h1>
        <p style={{ margin: "0 0 28px", fontSize: 17, lineHeight: 1.6, color: "#4A4036" }}>
          Plain-English guides for jewellers, diamond traders and bridal showrooms.
        </p>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 18 }}>
          {blogPosts.map((p) => (
            <li key={p.slug}>
              <Link className="lift" href={`/blog/${p.slug}`} style={{ display: "block", padding: 24, borderRadius: 20, background: "#FFFFFF", border: "1px solid #EADFCB", textDecoration: "none", color: "#2B2118" }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8A6420" }}>{p.category}</span>
                <h2 style={{ margin: "8px 0", fontFamily: "var(--font-cormorant)", fontSize: 28, fontWeight: 600, lineHeight: 1.15 }}>{p.title}</h2>
                <p style={{ margin: "0 0 10px", fontSize: 15, lineHeight: 1.6, color: "#4A4036" }}>{p.description}</p>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#6B4A14" }}>{p.readTime} · Read →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Article>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
    </Shell>
  );
}
