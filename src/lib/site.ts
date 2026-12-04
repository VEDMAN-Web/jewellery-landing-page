export const SITE_NAME = "SparkBeta Tech";
export const PHONE_E164 = "917990244083";
export const PHONE_DISPLAY = "+91 79902 44083";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/+$/, "");

/** Fired on window when a pricing card asks the lead form to pre-select a package. */
export const SELECT_PACKAGE_EVENT = "select-package";

export const waLink = (message: string): string =>
  `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;

/** Hours in which the 15-minute WhatsApp reply promise applies. */
export const REPLY_HOURS = "Mon–Sat, 9 AM–6 PM";
export const REPLY_HOURS_SHORT = "Mon–Sat 9–6";

/** Approximate yearly domain and hosting cost shown in the packages footer and the FAQ. */
export const DOMAIN_HOSTING_RANGE = "₹3,000–5,000";

export const WA_DEFAULT = waLink("Hi SparkBeta, I want a premium website for my jewellery business.");

export const WA_APP_QUOTE = waLink("Hi SparkBeta, I need a quote for a jewellery mobile app.");

export const ADDRESS = {
  street: "CyberCity IT Park, near VIP Circle, Mota Varachha",
  city: "Surat",
  region: "Gujarat",
  country: "IN",
} as const;

export const SEO_TITLE = "Jewellery Website Design from ₹4,999 | SparkBeta Tech, Surat";
export const SEO_DESCRIPTION =
  "Premium jewellery websites & apps from ₹4,999 by SparkBeta Tech, Surat. WhatsApp enquiries built in, live in 7 days. Get a free quote.";
