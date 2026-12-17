import { DOMAIN_HOSTING_RANGE, REPLY_HOURS, waLink } from "./site";

// Copy and data ported 1:1 from design/Main.dc.html.

/** Set to false to drop the Amiee Jewels card; Shringar and Lune then link to Reyu Jewels instead. */
export const SHOW_AMIEE = true;
const REYU_URL = "https://reyujewels.com";
const AMIEE_URL = "https://amieejewels.com";
/** Temporary address of the Dhiva store; swap when Dhiva's own domain is live. */
const DHIVA_URL = "https://dhiva.143-244-141-17.sslip.io";
const FALLBACK_URL = SHOW_AMIEE ? AMIEE_URL : REYU_URL;

const rawSlides = [
  {
    name: "Dhiva",
    live: true,
    href: DHIVA_URL,
    url: "dhiva.143-244-141-17.sslip.io",
    img: "/portfolio/site-dhiva.webp",
    alt: "Dhiva imitation jewellery online store",
    fits: "Premium Store",
    desc: "Imitation jewellery store, live now.",
  },
  {
    name: "Reyu Jewels",
    live: true,
    href: REYU_URL,
    url: "reyujewels.com",
    img: "/portfolio/site-reyu.webp",
    alt: "Reyu Jewels lab-grown diamond website",
    fits: "Business",
    desc: "Lab-grown diamonds, certified.",
  },
  {
    name: "Amiee Jewels",
    live: true,
    href: AMIEE_URL,
    url: "amieejewels.com",
    img: "/portfolio/site-amiee.webp",
    alt: "Amiee Jewels fine jewellery store",
    fits: "Premium Store",
    desc: "Fine jewellery catalogue and store.",
  },
  {
    name: "Shringar",
    live: false,
    href: FALLBACK_URL,
    url: "shringar-bridal.in",
    img: "/portfolio/site-shringar.webp",
    alt: "Bridal gold jewellery website design",
    fits: "Starter",
    desc: "Warm, traditional bridal gold look.",
  },
  {
    name: "Lune",
    live: false,
    href: FALLBACK_URL,
    url: "lunesilver.in",
    img: "/portfolio/site-lune.webp",
    alt: "Minimal silver jewellery store design",
    fits: "Premium Store",
    desc: "Clean online store for silver.",
  },
  {
    name: "Éclat",
    live: false,
    href: REYU_URL,
    url: "eclatdiamonds.in",
    img: "/portfolio/site-eclat.webp",
    alt: "Dark luxury diamond website design",
    fits: "Business",
    desc: "Dark luxury for solitaires.",
  },
];

export interface Slide {
  name: string;
  live: boolean;
  url: string;
  img: string;
  alt: string;
  fits: string;
  desc: string;
  tag: string;
  tagBg: string;
  tagInk: string;
  href: string;
}

export const slides: Slide[] = rawSlides
  .filter((s) => SHOW_AMIEE || s.name !== "Amiee Jewels")
  .map((s) => ({
    ...s,
    tag: s.live ? "Live website" : "Design style",
    tagBg: s.live ? "#1F6B45" : "#2B2118",
    tagInk: s.live ? "#FFFFFF" : "#F1D795",
  }));

export const problems = [
  {
    n: "01",
    t: "They check you online first",
    d: "Gold and diamonds are big purchases. Before visiting, buyers search your name. No website, or an outdated one, makes even a great showroom look small.",
  },
  {
    n: "02",
    t: "They want proof of purity",
    d: "Buyers look for BIS hallmark, HUID and diamond certificates. A website puts that proof on display, before they ever walk in.",
  },
  {
    n: "03",
    t: "Instagram alone looks small",
    d: "Posts get lost in the feed. A website shows your full collection, prices and story in one trusted place that you own.",
  },
];

export const freebies = [
  "SSL security (https)",
  "WhatsApp chat button",
  "Google Business Profile setup",
  "Fast-loading pages",
  "Mobile-first design",
  "Basic Google SEO",
];

export const steps = [
  { n: "01", t: "Share your details", d: "Fill the form. We WhatsApp you within 15 minutes (" + REPLY_HOURS + ") with your quote." },
  { n: "02", t: "Free design call", d: "We understand your brand, collection and customers. No charge." },
  {
    n: "03",
    t: "Pay 35%, approve the design",
    d: "We show you the design first and build only after you say yes.",
  },
  {
    n: "04",
    t: "Go live, pay the balance",
    d: "Your website launches and free support starts the same day.",
  },
];

export const stats = [
  { v: "54", l: "designers, developers & marketers" },
  { v: "7 days", l: "fastest delivery (Starter)" },
  { v: "1 month", l: "free support on every package" },
  { v: "100%", l: "ownership of your website" },
];

export const faqs = [
  {
    q: "Why is it so affordable?",
    a: "We start from jewellery layouts we have already designed and tested, then customise them to your brand. You get a premium design without paying for months of work.",
  },
  {
    q: "Are there any hidden costs?",
    a: `No. The package price is one-time. Only your domain and hosting are paid separately: approx ${DOMAIN_HOSTING_RANGE} per year, billed at actual cost, and we set them up for you.`,
  },
  {
    q: "How do I pay?",
    a: "35% advance to start. The balance only after you approve the final website, before it goes live.",
  },
  {
    q: "What is an admin panel?",
    a: "A simple dashboard where you add jewellery, change prices, update banners and today’s gold rate yourself, without calling a developer. It comes with Business and Premium Store.",
  },
  {
    q: "What does free support cover?",
    a: "Text and photo changes, fixing any issues, and help on WhatsApp for 1 month after launch, on every package. After that, low-cost monthly plans are available.",
  },
  {
    q: "Will I own the website?",
    a: "Yes. The website and domain are registered in your name. It is 100% yours.",
  },
  {
    q: "What do I need to give you?",
    a: "Your logo, product photos, business details and a few lines about your brand. We guide you on the rest.",
  },
  {
    q: "Can I upgrade later?",
    a: "Yes. Start with Starter and move to Business or Premium Store anytime. You only pay the difference.",
  },
  {
    q: "Can you also build software for my factory and billing?",
    a: "Yes. Package 4 is custom jewellery software, from manufacturing and karigar work to stock, billing and online sales. We build it in phases after a free call. Message us on WhatsApp for a quote.",
  },
];

export const posts = [
  {
    cat: "Guide",
    t: "7 things every jewellery website must have",
    d: "The pages, trust signals and buttons that turn website visitors into showroom walk-ins.",
    time: "4 min read",
    href: "/blog/jewellery-website-must-haves",
    bg: "linear-gradient(135deg, #FBF1DD 0%, #F3DFC0 100%)",
    ink: "#8A6420",
  },
  {
    cat: "Trust",
    t: "How to show BIS hallmark & HUID on your website",
    d: "Help buyers verify purity online, and win their trust before they visit.",
    time: "3 min read",
    href: "/blog/bis-hallmark-huid-on-website",
    bg: "linear-gradient(135deg, #F7E4DA 0%, #EECBC0 100%)",
    ink: "#9A4E3A",
  },
  {
    cat: "How-to",
    t: "Shoot catalogue-quality jewellery photos on your phone",
    d: "Simple light and background tricks for photos that sell.",
    time: "5 min read",
    href: "/blog/jewellery-photos-on-phone",
    bg: "linear-gradient(135deg, #ECE6F3 0%, #D9D0EA 100%)",
    ink: "#5B4A86",
  },
];

export interface PlanItem {
  t: string;
  ok: boolean;
  no: boolean;
  ink: string;
  weight: number;
}

export interface Plan {
  name: string;
  forWho: string;
  price: string;
  perDay: string;
  support: string;
  days: string;
  cta: string;
  featured: boolean;
  cls: string;
  bg: string;
  border: string;
  shadow: string;
  btnBg: string;
  btnInk: string;
  items: PlanItem[];
}

const ok = (t: string, strong = false): PlanItem => ({
  t,
  ok: true,
  no: false,
  ink: "#2B2118",
  weight: strong ? 700 : 400,
});
const no = (t: string): PlanItem => ({ t, ok: false, no: true, ink: "#6F675F", weight: 400 });
const plain = {
  cls: "reveal lift",
  bg: "#FBF8F2",
  border: "1px solid #EADFCB",
  shadow: "none",
  btnBg: "#FFFFFF",
  btnInk: "#6B4A14",
  featured: false,
};

export const plans: Plan[] = [
  {
    ...plain,
    name: "Starter",
    forWho: "For new brands that need a premium look, fast.",
    price: "₹4,999",
    perDay: "About ₹14 a day for the first year",
    support: "1 month",
    days: "7 days",
    cta: "Choose Starter",
    items: [
      ok("5 pages: Home, About, Collection, Contact, FAQ"),
      ok("Up to 10 products with photos"),
      ok("Premium design, perfect on mobile"),
      ok("WhatsApp, call & enquiry form"),
      ok("BIS hallmark & HUID info section"),
      ok("Google Maps & store timings"),
      ok("2 rounds of changes"),
      no("Admin panel"),
      no("Blog"),
      no("Online payments"),
    ],
  },
  {
    cls: "reveal lift glow",
    name: "Business",
    forWho: "For showrooms with a big collection to show.",
    price: "₹11,999",
    perDay: "About ₹33 a day for the first year",
    support: "1 month",
    days: "12 days",
    cta: "Choose Business →",
    featured: true,
    bg: "linear-gradient(165deg, #FFFFFF 0%, #FBF0DC 100%)",
    border: "2px solid #B88A3A",
    shadow: "0 28px 60px rgba(107,74,20,0.2)",
    btnBg: "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
    btnInk: "#FFFFFF",
    items: [
      ok("Everything in Starter, plus:", true),
      ok("Admin panel: add products, prices & banners yourself", true),
      ok("Up to 12 pages, including Blog"),
      ok("Up to 300 products with categories & filters"),
      ok("Today's gold rate on your site, updated from admin"),
      ok("Certificate pages: BIS hallmark, IGI & GIA"),
      ok("Google Analytics & Meta Pixel setup"),
      ok("3 rounds of changes"),
      no("Online payments"),
    ],
  },
  {
    ...plain,
    name: "Premium Store",
    forWho: "For brands ready to sell online across India.",
    price: "₹20,999",
    perDay: "About ₹58 a day for the first year",
    support: "1 month",
    days: "20 days",
    cta: "Choose Premium",
    items: [
      ok("Everything in Business, plus:", true),
      ok("Full online store: cart & checkout", true),
      ok("UPI, card & COD payments"),
      ok("Unlimited products"),
      ok("Orders, customers & stock in admin panel"),
      ok("Coupons, wishlist & order emails"),
      ok("Advanced product SEO"),
      ok("5 rounds of changes"),
    ],
  },
];

export interface CustomModule {
  icon: "factory" | "stock" | "billing" | "online" | "owner" | "how";
  t: string;
  items: string[];
}

/** Package 4: custom software, contact-only (no price). */
export const customPackage = {
  label: "Package 4 · Custom",
  name: "Custom Jewellery Software",
  line: "From your factory to online sales, all in one system.",
  bestFor: "manufacturers, wholesalers and showrooms with many branches.",
  price: "Custom quote",
  priceNote: "Price after a free call with our team",
  cta: "Talk to our team",
  ctaHref: waLink("Hi SparkBeta, I want to know about Package 4: Custom Jewellery Software."),
  modules: [
    {
      icon: "factory",
      t: "Factory",
      items: ["Order and job card for every piece", "Gold given to and taken back from karigars", "Loss at every stage, tracked"],
    },
    {
      icon: "stock",
      t: "Stock",
      items: ["Tag, barcode or RFID on each piece", "Weight, purity and HUID records", "Stock of all branches in one place"],
    },
    {
      icon: "billing",
      t: "Shop billing",
      items: ["Bill with today's gold rate and GST", "Old gold exchange and repairs", "Gold saving schemes with reminders"],
    },
    {
      icon: "online",
      t: "Online sales",
      items: ["Website and app linked to your stock", "Dealer app for B2B orders", "WhatsApp and online orders"],
    },
    {
      icon: "owner",
      t: "Owner app",
      items: ["Sales, stock and profit on your phone", "Staff logins with limited access", "Daily report on WhatsApp"],
    },
    {
      icon: "how",
      t: "How we work",
      items: ["Free call to understand your business", "Built in phases: start small, add more", "Your software, 100% yours"],
    },
  ] as CustomModule[],
};
