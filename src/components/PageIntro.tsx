import type { ReactNode } from "react";

/** Narrow reading column used by the blog and privacy pages. */
export function Article({ children }: { children: ReactNode }) {
  return (
    <article
      className="prose"
      style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(28px, 4cqw, 56px) 20px" }}
    >
      {children}
    </article>
  );
}
