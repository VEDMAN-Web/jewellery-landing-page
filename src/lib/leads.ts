// Self-contained on purpose (no imports) so it can be unit-tested with `node --test`.

export const PACKAGE_NAMES = ["Starter", "Business", "Premium Store", "Not selected", "Not sure"] as const;
export type PackageName = (typeof PACKAGE_NAMES)[number];

/** Package price in INR, used as the Meta `Lead` event value. "Not selected" / "Not sure" have no price. */
export const PACKAGE_PRICES: Record<PackageName, number> = {
  Starter: 4999,
  Business: 11999,
  "Premium Store": 20999,
  "Not selected": 0,
  "Not sure": 0,
};

export interface Utm {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
}

export interface LeadInput {
  fullname: string;
  phone: string;
  business: string;
  email: string;
  package: PackageName;
  utm: Utm;
  fbclid: string;
  fbp: string;
  fbc: string;
}

export type LeadErrors = Partial<Record<"fullname" | "phone" | "business" | "email" | "package", string>>;

const TRACKING_MAX = 200;
const BUSINESS_MAX = 120;
const EMAIL_MAX = 120;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns "+91XXXXXXXXXX" for a valid Indian mobile number, otherwise null. */
export function normalisePhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+91")) d = d.slice(3);
  else if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  else if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

const text = (v: unknown, max = TRACKING_MAX): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const isPackage = (v: unknown): v is PackageName =>
  typeof v === "string" && (PACKAGE_NAMES as readonly string[]).includes(v);

export function validateLead(
  body: unknown,
): { ok: true; data: LeadInput } | { ok: false; errors: LeadErrors } {
  const b = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const errors: LeadErrors = {};

  const fullname = typeof b.fullname === "string" ? b.fullname.trim() : "";
  if (fullname.length < 2 || fullname.length > 80) errors.fullname = "Please enter your name (2 to 80 letters).";

  const phone = typeof b.phone === "string" ? normalisePhone(b.phone) : null;
  if (!phone) errors.phone = "Please enter a valid 10-digit Indian mobile number.";

  const business = typeof b.business === "string" ? b.business.trim() : "";
  if (business.length > BUSINESS_MAX) errors.business = "Business name can be at most 120 characters.";

  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (email && (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email))) errors.email = "Please enter a valid email address.";

  if (!isPackage(b.package)) errors.package = "Please choose a package.";

  if (Object.keys(errors).length > 0 || !phone || !isPackage(b.package)) return { ok: false, errors };

  const utm = (typeof b.utm === "object" && b.utm !== null ? b.utm : {}) as Record<string, unknown>;
  return {
    ok: true,
    data: {
      fullname,
      phone,
      business,
      email,
      package: b.package,
      utm: {
        source: text(utm.source),
        medium: text(utm.medium),
        campaign: text(utm.campaign),
        content: text(utm.content),
        term: text(utm.term),
      },
      fbclid: text(b.fbclid),
      fbp: text(b.fbp),
      fbc: text(b.fbc),
    },
  };
}

/** Document stored in the `leads` collection. */
export interface LeadDoc extends LeadInput {
  source: "landing";
  userAgent: string;
  ip: string;
  eventId: string;
  createdAt: Date;
}
