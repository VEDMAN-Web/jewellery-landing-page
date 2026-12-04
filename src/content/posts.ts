import { posts } from "@/lib/site-data";

export interface PostSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PostBody {
  seoTitle: string;
  date: string;
  intro: string[];
  sections: PostSection[];
}

const bodies: Record<string, PostBody> = {
  "jewellery-website-must-haves": {
    seoTitle: "7 Must-Haves for a Jewellery Website | SparkBeta Tech",
    date: "2026-12-04",
    intro: [
      "A jewellery website has one job: to make a stranger feel safe enough to walk into your showroom or send you a message. Gold and diamonds are big purchases, so people look for signs that you are real, honest and easy to reach.",
      "These seven things do most of that work. If your website is missing any of them, fix those first before spending on anything fancy.",
    ],
    sections: [
      {
        heading: "1. A homepage that says what you sell and where",
        paragraphs: [
          "Someone who lands on your page should know within a few seconds who you are, what you sell and which city you are in. Put your shop name, a short line such as \"Bridal gold and diamond jewellery in Surat\", and one clear button on the first screen.",
          "Avoid long welcome speeches and slideshows of ten banners. One strong photo and one clear line works better than a crowded top of the page.",
        ],
      },
      {
        heading: "2. Call and WhatsApp buttons that are always within reach",
        paragraphs: [
          "Most jewellery sales in India start with a conversation. Make that conversation one tap away. Put a call button and a WhatsApp button in the header and keep a WhatsApp button floating on every page.",
          "Set up the WhatsApp button with a ready message, for example \"Hi, I saw your website and I want to know more about your bridal collection\". It saves the customer typing and tells you which page brought them.",
        ],
      },
      {
        heading: "3. Photos that show the real piece",
        paragraphs: [
          "Buyers cannot touch your jewellery, so photos must do the job. Show each piece clearly on a plain background, from the front and from a close angle. A photo worn on a hand or neck helps the customer judge the size.",
          "Use your own photos, not pictures copied from catalogues or other websites. Customers notice when the piece they see online is not the piece in the showroom.",
        ],
      },
      {
        heading: "4. Honest details on every product",
        paragraphs: [
          "A product page should answer the questions customers ask first. Write the metal and purity, the approximate weight, the stones used and the size or length where it matters.",
        ],
        bullets: [
          "Metal and purity, for example 22K gold or 925 silver",
          "Approximate weight in grams",
          "Stone details and certificate, if it is a diamond piece",
          "Price, or a clear line such as \"Price on request, message us on WhatsApp\"",
        ],
      },
      {
        heading: "5. Proof of purity and certificates",
        paragraphs: [
          "Purity is the biggest worry for a gold or diamond buyer. Show your BIS hallmark information, and for diamonds show the certificate details you offer. Put this on the product page and also on a short page that explains how you guarantee purity.",
          "Our separate guide on showing BIS hallmark and HUID on your website explains how to present this.",
        ],
      },
      {
        heading: "6. Your showroom address, map and timings",
        paragraphs: [
          "A website that shows a real shop with a real address feels trustworthy. Add your full address, a Google Maps link, your opening hours and a photo of your shop front so people can recognise it when they arrive.",
          "Keep this the same everywhere: on your website, on Google Business Profile and on your social pages. Different timings in different places confuse customers.",
        ],
      },
      {
        heading: "7. Fast loading and a layout built for phones",
        paragraphs: [
          "Many of your customers will open your website on a phone, often on a mobile network. Large uncompressed photos make a page slow, and slow pages lose visitors before they see a single piece.",
          "Check your own website on your phone. Can you read the text without zooming? Can you tap the buttons easily? Do the pages open quickly? If the answer to any of these is no, that is the first thing to fix.",
        ],
      },
    ],
  },

  "bis-hallmark-huid-on-website": {
    seoTitle: "BIS Hallmark & HUID on Your Jewellery Website",
    date: "2026-12-04",
    intro: [
      "When someone buys gold online or checks a jeweller before visiting, the first question in their mind is simple: is this really the purity you claim? A hallmark is the best answer you have, and your website is the right place to show it.",
      "This guide explains what a hallmark and a HUID are, and how to present them on your website in a way buyers understand.",
    ],
    sections: [
      {
        heading: "What a BIS hallmark shows",
        paragraphs: [
          "A BIS hallmark is a mark put on gold jewellery to confirm its purity. It carries the BIS logo and the purity, also called fineness, of the metal. A piece marked 22K916, for example, is 22 carat gold with a fineness of 916.",
          "Because the mark is applied by a recognised hallmarking centre and not by the seller, buyers treat it as independent proof.",
        ],
      },
      {
        heading: "What a HUID is",
        paragraphs: [
          "HUID stands for Hallmark Unique Identification. It is a six-character code made of letters and numbers, and every hallmarked piece gets its own. It is the part that makes each piece traceable, because no two pieces share the same HUID.",
        ],
      },
      {
        heading: "How buyers can verify a HUID",
        paragraphs: [
          "Buyers can check a HUID in the BIS Care app. This is useful for you because it means your customers do not have to simply trust you: they can confirm the details themselves. A jeweller who invites that check looks confident and honest.",
          "On your website, tell customers this in one short line, for example: \"Every piece carries a BIS hallmark with HUID. You can verify it in the BIS Care app.\"",
        ],
      },
      {
        heading: "Where to show it on your website",
        paragraphs: [
          "Show purity proof in three places so buyers meet it at every step.",
        ],
        bullets: [
          "On the homepage, as a short trust line near the top or just below your first section",
          "On each product page, next to the metal and weight details",
          "On a short page of its own that explains your purity promise in plain words",
        ],
      },
      {
        heading: "What to write on a product page",
        paragraphs: [
          "Keep the details simple and the same for every product. A clear block like the one below works well, with the facts filled in for each piece.",
        ],
        bullets: [
          "Metal and purity, for example 22K916 gold",
          "BIS hallmark: yes, with HUID",
          "Gross and net weight in grams",
          "Stone details, if any, with a certificate for diamonds",
        ],
      },
      {
        heading: "Photograph the hallmark",
        paragraphs: [
          "A clear close-up of the hallmark on a real piece builds more trust than any sentence. Take one or two close photos that show the BIS logo, the purity mark and the HUID, and add them to the page that explains your purity promise. Use a steady hand and good light so the small letters can be read.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        paragraphs: [
          "Do not claim a hallmark for pieces that do not have one, and do not use the logo as decoration on products that are not hallmarked. If some items, such as silver or certain stone-set pieces, are marked differently, say so honestly on those pages.",
          "Rules for hallmarking can change, so check the current BIS requirements for your type of jewellery and keep the wording on your website in line with them.",
        ],
      },
    ],
  },

  "jewellery-photos-on-phone": {
    seoTitle: "Jewellery Photos on a Phone: Simple How-To | SparkBeta",
    date: "2026-12-04",
    intro: [
      "You do not need a studio or an expensive camera to photograph jewellery for your website. A modern phone, a window and a few cheap items from a stationery shop can give you photos that look clean and professional.",
      "Good photos matter more for jewellery than for almost anything else, because the customer cannot touch or try the piece. Here is a simple routine you can follow, step by step.",
    ],
    sections: [
      {
        heading: "Start with soft daylight",
        paragraphs: [
          "Place your table next to a window, in the daytime, away from direct sunlight. Soft daylight shows the true colour of gold and the sparkle of stones without harsh shadows.",
          "Do not use the phone flash. It creates a bright spot on shiny metal and flattens the piece. Switch off the room lights as well, because yellow bulbs change the colour of your photos.",
        ],
      },
      {
        heading: "Choose a plain background",
        paragraphs: [
          "A plain background keeps attention on the jewellery. White, cream or soft grey suits most pieces. Dark velvet or black card can make diamonds and silver stand out, but it also makes dust easy to see, so keep it clean.",
          "Use the same background for every product in a collection. When all photos match, your website looks organised and professional.",
        ],
      },
      {
        heading: "Keep the phone steady",
        paragraphs: [
          "Shaky photos look blurry, especially on close shots. Use a small tripod, or rest the phone on a stack of books and use the self-timer so your finger does not move it. Wipe the camera lens with a soft cloth before you start, because a fingerprint makes every photo look hazy.",
          "Tap on the jewellery on the screen so the phone focuses on it, and slide the brightness a little if the piece looks too dark or too bright.",
        ],
      },
      {
        heading: "Take the same set of shots for every piece",
        paragraphs: [
          "A fixed set of photos makes your catalogue consistent and saves time. For each product, take these.",
        ],
        bullets: [
          "A front view that shows the whole piece",
          "A close-up of the stones, design or clasp",
          "A side or angled view to show depth",
          "A photo of the piece being worn, or placed on a hand or neck, to show the size",
        ],
      },
      {
        heading: "Control reflections",
        paragraphs: [
          "Shiny metal reflects everything around it, including you and your phone. Stand so that your shadow does not fall on the piece. A white sheet or sheet of paper held near the jewellery softens reflections and fills dark patches.",
          "For diamonds and stones, a little contrast helps them sparkle. A slight angle to the window light often brings out the shine without making the photo look flat.",
        ],
      },
      {
        heading: "Edit lightly",
        paragraphs: [
          "Use the editing tools already in your phone gallery. Crop every photo to the same shape, for example a square, and keep the piece in the centre with a little space around it. Raise the brightness slightly if needed.",
          "Do not push the colours too far. Gold that looks orange or stones that look unnaturally bright will disappoint the customer when they see the real piece in your showroom, and that hurts trust. The aim is to show the piece as it truly looks.",
        ],
      },
      {
        heading: "Prepare photos for your website",
        paragraphs: [
          "Phone photos are very large. Ask your website team to compress them, or use a free compression tool before uploading, so your pages load quickly on mobile networks. Name each file clearly, for example \"22k-gold-necklace-front\", which also helps people who use screen readers and helps search engines understand the picture.",
          "Add a short description, called alt text, to every photo on your website, such as \"22 carat gold temple necklace, front view\".",
        ],
      },
      {
        heading: "Build the habit",
        paragraphs: [
          "Set aside one fixed hour each week to photograph new pieces in the same place with the same setup. A regular routine keeps your catalogue fresh and your photos consistent, and it costs almost nothing.",
        ],
      },
    ],
  },
};

export interface BlogPost extends PostBody {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = posts.map((p) => {
  const slug = p.href.split("/").pop() ?? "";
  const body = bodies[slug];
  if (!body) throw new Error(`Missing blog content for ${slug}`);
  return { ...body, slug, title: p.t, description: p.d, category: p.cat, readTime: p.time };
});

export const findPost = (slug: string): BlogPost | undefined => blogPosts.find((p) => p.slug === slug);
