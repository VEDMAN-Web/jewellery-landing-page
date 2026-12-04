"use client";

import type { CSSProperties } from "react";
import type { Plan } from "@/lib/site-data";
import { SELECT_PACKAGE_EVENT } from "@/lib/site";

export function PackageButton({ p }: { p: Pick<Plan, "name" | "btnBg" | "btnInk" | "cta"> }) {
  return (
    <>
      <a
        className="btn"
        href="#quote"
        onClick={() => window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: p.name }))}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "52px",
          borderRadius: "14px",
          border: "1px solid #8A6420",
          background: p.btnBg,
          color: p.btnInk,
          fontSize: "15px",
          fontWeight: "700",
          textDecoration: "none",
        }}
      >
        {p.cta}
      </a>
    </>
  );
}
