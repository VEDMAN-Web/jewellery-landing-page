import type { Metadata } from "next";
import { Article } from "@/components/PageIntro";
import { Shell } from "@/components/Shell";
import { PHONE_DISPLAY, SITE_NAME, WA_DEFAULT } from "@/lib/site";

const TITLE = `Privacy Policy | ${SITE_NAME}`;
const DESCRIPTION = "What SparkBeta Tech collects when you request a quote, why we collect it, how long we keep it and how to ask us to delete it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", locale: "en_IN", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, url: "/privacy" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const h2 = { margin: "30px 0 8px", fontFamily: "var(--font-cormorant)", fontSize: 28, fontWeight: 600 } as const;
const p = { margin: "0 0 12px", fontSize: 16, lineHeight: 1.7, color: "#2B2118" } as const;

export default function PrivacyPage() {
  return (
    <Shell>
      <Article>
        <h1 style={{ margin: "0 0 14px", fontFamily: "var(--font-cormorant)", fontSize: "clamp(36px, 5cqw, 52px)", fontWeight: 600, lineHeight: 1.08 }}>
          Privacy Policy
        </h1>
        <p style={p}>This page explains, in plain words, what {SITE_NAME} does with the details you give us on this website.</p>

        <h2 style={h2}>What we collect</h2>
        <p style={p}>When you ask for a free quote we collect your name, WhatsApp number, business name and the package you are interested in. We also record the marketing link you came from (for example the campaign name in the address), your browser details and your IP address. The IP address is used to stop spam.</p>

        <h2 style={h2}>Why we collect it</h2>
        <p style={p}>We use your details only to reply to your request on WhatsApp or phone, send you a quote and arrange a design call. We do not sell your details and we do not share your number with other businesses.</p>

        <h2 style={h2}>Cookies and Meta Pixel</h2>
        <p style={p}>We use the Meta (Facebook) Pixel to measure whether our advertisements work. The Pixel sets cookies in your browser and tells Meta when you visit this page, view our packages, send a quote request or tap a WhatsApp link. This helps us show our advertisements to relevant people. You can block these cookies in your browser settings or with a privacy extension, and the website will still work.</p>

        <h2 style={h2}>How long we keep your details</h2>
        <p style={p}>We keep quote requests for as long as we need them to follow up with you and to keep a record of our work, and we review and remove old requests regularly.</p>

        <h2 style={h2}>Asking us to delete your details</h2>
        <p style={p}>
          You can ask us to show or delete the details we hold about you at any time. Message us on{" "}
          <a href={WA_DEFAULT} target="_blank" rel="noopener" style={{ color: "#1F6B45", fontWeight: 700 }}>WhatsApp</a> or call{" "}
          <a href="tel:+917990244083" style={{ color: "#6B4A14", fontWeight: 700 }}>{PHONE_DISPLAY}</a> and tell us the number you used. We will remove your request.
        </p>

        <h2 style={h2}>Changes</h2>
        <p style={p}>If we change how we use your details, we will update this page.</p>
      </Article>
    </Shell>
  );
}
