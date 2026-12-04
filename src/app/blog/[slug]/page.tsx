import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCta } from "@/components/BlogCta";
import { JsonLd } from "@/components/JsonLd";
import { Article } from "@/components/PageIntro";
import { Shell } from "@/components/Shell";
import { blogPosts, findPost } from "@/content/posts";
import { breadcrumbLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: SITE_NAME,
      title: post.seoTitle,
      description: post.description,
      url,
      publishedTime: post.date,
    },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.description },
  };
}

const h2 = { margin: "36px 0 10px", fontFamily: "var(--font-cormorant)", fontSize: 32, fontWeight: 600, lineHeight: 1.12 } as const;
const body = { margin: "0 0 14px", fontSize: 17, lineHeight: 1.75, color: "#2B2118" } as const;

export default async function BlogPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  const blogPostingLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}/opengraph-image`,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <Shell>
      <Article>
        <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#8A6420" }}>
          {post.category} · {post.readTime}
        </p>
        <h1 style={{ margin: "0 0 18px", fontFamily: "var(--font-cormorant)", fontSize: "clamp(36px, 5cqw, 52px)", fontWeight: 600, lineHeight: 1.08 }}>
          {post.title}
        </h1>
        {post.intro.map((t) => (
          <p key={t} style={body}>{t}</p>
        ))}
        {post.sections.map((s) => (
          <section key={s.heading}>
            <h2 style={h2}>{s.heading}</h2>
            {s.paragraphs.map((t) => (
              <p key={t} style={body}>{t}</p>
            ))}
            {s.bullets && (
              <ul style={{ ...body, paddingLeft: 22 }}>
                {s.bullets.map((b) => (
                  <li key={b} style={{ marginBottom: 6 }}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <BlogCta />
      </Article>
      <JsonLd data={blogPostingLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
    </Shell>
  );
}
