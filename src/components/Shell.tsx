import type { ReactNode } from "react";
import { FloatingCta } from "./FloatingCta";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Page frame from the design: container-type wrapper (drives the responsive @container rules), header, footer. */
export function Shell({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return (
    <div className="page-shell">
      <Header home={home} />
      <main>{children}</main>
      <Footer home={home} />
      {home && <FloatingCta />}
    </div>
  );
}
