"use client";

import type { CSSProperties } from "react";
import { useEffect, useState, type FormEvent } from "react";
import { PACKAGE_PRICES, type PackageName } from "@/lib/leads";
import { track } from "@/lib/pixel";
import { collectTracking } from "@/lib/tracking";
import { SELECT_PACKAGE_EVENT, WA_DEFAULT, waLink } from "@/lib/site";

export function LeadForm() {
  const [stage, setStage] = useState<"form" | "sending" | "sent">("form");
  const [pkg, setPkg] = useState<PackageName>("Business");
  const [filled, setFilled] = useState(1);
  const [lead, setLead] = useState({ name: "", business: "" });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onSelect = (e: Event) => setPkg((e as CustomEvent<PackageName>).detail);
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, []);

  const progressLabel = filled === 4 ? "All set! Tap the button" : filled + " of 4 done";
  const progressPct = filled * 25 + "%";
  const firstName = lead.name.trim().split(" ")[0] || "there";
  const waLead = waLink(
    "Hi SparkBeta, I am " +
      (lead.name || "interested") +
      (lead.business ? " from " + lead.business : "") +
      ". I just requested a quote for the " +
      pkg +
      " package. Please share the details.",
  );
  const sparks = [
    ["0px", "-56px", "#D9B56A"],
    ["40px", "-40px", "#94692A"],
    ["56px", "0px", "#E8C97E"],
    ["40px", "40px", "#B88A3A"],
    ["0px", "56px", "#D9B56A"],
    ["-40px", "40px", "#94692A"],
    ["-56px", "0px", "#E8C97E"],
    ["-40px", "-40px", "#B88A3A"],
  ].map((a) => ({ x: a[0], y: a[1], c: a[2] }));

  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const f = e.currentTarget;
    const v = (k: string) => ((f.elements.namedItem(k) as HTMLInputElement | null)?.value.trim() ? 1 : 0);
    setFilled(1 + v("fullname") + v("phone") + v("business"));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (k: string) =>
      String((f.elements.namedItem(k) as HTMLInputElement | null)?.value ?? "").trim();
    const name = get("fullname");
    const business = get("business");
    setLead({ name, business });
    setError(null);
    setStage("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname: name,
          phone: get("phone"),
          business,
          package: pkg,
          company_website: get("company_website"),
          ...collectTracking(),
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        eventId?: string;
        errors?: Record<string, string>;
      } | null;
      if (res.ok && json?.ok) {
        track("Lead", { content_name: pkg, currency: "INR", value: PACKAGE_PRICES[pkg] }, json.eventId);
        setStage("sent");
        return;
      }
      if (res.status === 400 && json?.errors)
        setError(Object.values(json.errors)[0] ?? "Please check your details.");
      else if (res.status === 429)
        setError("Too many requests from your network. Please try again in a few minutes.");
      else setError("We could not save your request right now.");
    } catch {
      setError("Network problem. Please check your connection and try again.");
    }
    setStage("form");
  };

  return (
    <>
      <div
        id="quote"
        className="a-pop d2"
        style={{
          flex: "1 1 360px",
          minWidth: "0",
          maxWidth: "440px",
          margin: "0 auto",
          padding: "24px",
          borderRadius: "24px",
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.95)",
          boxShadow: "0 24px 60px rgba(107,74,20,0.15), inset 0 1px 0 rgba(255,255,255,0.9)",
          scrollMarginTop: "90px",
        }}
      >
        {stage !== "sent" && (
          <form
            onSubmit={onSubmit}
            onInput={onInput}
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F6B45",
                }}
              >
                <span style={{ position: "relative", width: "8px", height: "8px" }}>
                  <span
                    className="ring"
                    style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#2E9E63" }}
                  ></span>
                  <span
                    style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#2E9E63" }}
                  ></span>
                </span>
                We reply on WhatsApp within 15 minutes
              </span>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "30px",
                  fontWeight: "600",
                  lineHeight: "1.1",
                }}
              >
                Get your free quote
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#5E5346",
                }}
              >
                <span>{progressLabel}</span>
                <span>{progressPct}</span>
              </div>
              <div
                style={{ height: "6px", borderRadius: "999px", background: "#EFE6D6", overflow: "hidden" }}
              >
                <div
                  className="bar"
                  style={{
                    height: "100%",
                    width: progressPct,
                    borderRadius: "999px",
                    background: "linear-gradient(90deg, #94692A, #D9B56A)",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))",
                gap: "12px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Your name *
                <input
                  required
                  name="fullname"
                  autoComplete="name"
                  style={{
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1px solid #D9CBB0",
                    background: "#FFFFFF",
                    font: "inherit",
                    fontWeight: "400",
                    fontSize: "16px",
                    color: "#2B2118",
                  }}
                />
              </label>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                WhatsApp number *
                <input
                  required
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  pattern="[0-9 +]{10,15}"
                  title="Enter a 10-digit mobile number"
                  style={{
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1px solid #D9CBB0",
                    background: "#FFFFFF",
                    font: "inherit",
                    fontWeight: "400",
                    fontSize: "16px",
                    color: "#2B2118",
                  }}
                />
              </label>
            </div>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              Jewellery business name *
              <input
                required
                name="business"
                autoComplete="organization"
                style={{
                  minHeight: "48px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid #D9CBB0",
                  background: "#FFFFFF",
                  font: "inherit",
                  fontWeight: "400",
                  fontSize: "16px",
                  color: "#2B2118",
                }}
              />
            </label>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              Package *
              <select
                required
                name="package"
                value={pkg}
                onChange={(e) => setPkg(e.target.value as PackageName)}
                style={{
                  minHeight: "48px",
                  padding: "0 10px",
                  borderRadius: "12px",
                  border: "1px solid #D9CBB0",
                  background: "#FFFFFF",
                  font: "inherit",
                  fontWeight: "400",
                  fontSize: "15px",
                  color: "#2B2118",
                }}
              >
                <option value="Starter">Starter – ₹4,999</option>
                <option value="Business">Business – ₹11,999 (with admin panel)</option>
                <option value="Premium Store">Premium Store – ₹20,999</option>
                <option value="Not sure">Not sure – help me choose</option>
              </select>
            </label>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-10000px",
                width: "1px",
                height: "1px",
                overflow: "hidden",
              }}
            >
              <label>
                Company website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error && (
              <p
                role="alert"
                style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#9B2C2C", lineHeight: 1.5 }}
              >
                {error}{" "}
                <a href={WA_DEFAULT} target="_blank" rel="noopener" style={{ color: "#1F6B45" }}>
                  Message us on WhatsApp instead
                </a>
              </p>
            )}
            <button
              className="btn"
              type="submit"
              disabled={stage === "sending"}
              style={{
                minHeight: "54px",
                border: "0",
                borderRadius: "14px",
                cursor: "pointer",
                background: "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
                color: "#FFFFFF",
                font: "inherit",
                fontSize: "17px",
                fontWeight: "700",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                boxShadow: "0 10px 24px rgba(107,74,20,0.3), inset 0 1px 0 rgba(255,255,255,0.35)",
              }}
            >
              {stage === "sending" ? (
                <>
                  <span
                    className="spin"
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.35)",
                      borderTopColor: "#FFFFFF",
                    }}
                  ></span>
                  Sending…
                </>
              ) : (
                <>Get my free quote →</>
              )}
            </button>
            <p style={{ margin: "0", textAlign: "center", fontSize: "12px", color: "#5E5346" }}>
              No payment now · Your number is never shared
            </p>
          </form>
        )}
        {stage === "sent" && (
          <div
            className="a-pop"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "14px",
              padding: "8px 4px",
            }}
          >
            <div style={{ position: "relative", width: "96px", height: "96px" }}>
              {sparks.map((sp) => (
                <span
                  key={sp.c + sp.x + sp.y}
                  className="spark"
                  style={
                    {
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: "8px",
                      height: "8px",
                      borderRadius: "2px",
                      transform: "rotate(45deg)",
                      background: sp.c,
                      "--x": sp.x,
                      "--y": sp.y,
                    } as CSSProperties
                  }
                />
              ))}
              <svg
                width="96"
                height="96"
                viewBox="0 0 24 24"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ position: "relative" }}
              >
                <circle cx="12" cy="12" r="10.5" fill="#FBF1DD" stroke="none"></circle>
                <circle
                  className="draw"
                  pathLength="1"
                  cx="12"
                  cy="12"
                  r="10.5"
                  stroke="#B88A3A"
                  strokeWidth="1.2"
                ></circle>
                <path
                  className="draw2"
                  pathLength="1"
                  d="m7.5 12.3 3 3 6-6.6"
                  stroke="#6B4A14"
                  strokeWidth="1.8"
                ></path>
              </svg>
            </div>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "34px",
                fontWeight: "600",
                lineHeight: "1.1",
              }}
            >
              Thank you, {firstName}!
            </h2>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#4A4036" }}>
              Your request for the <b>{pkg}</b> package is in. Tap below to get your quote on WhatsApp right
              now.
            </p>
            <a
              className="btn"
              href={waLead}
              target="_blank"
              rel="noopener"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                width: "100%",
                minHeight: "58px",
                borderRadius: "14px",
                background: "#1F7A4D",
                color: "#FFFFFF",
                fontSize: "17px",
                fontWeight: "700",
                textDecoration: "none",
                boxShadow: "0 12px 28px rgba(31,122,77,0.35)",
              }}
            >
              <span
                className="ring"
                style={{
                  position: "absolute",
                  inset: "0",
                  borderRadius: "14px",
                  border: "2px solid #2E9E63",
                }}
              ></span>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.3A8.4 8.4 0 1 1 21 11.5z"></path>
              </svg>
              Chat on WhatsApp now
            </a>
            <span style={{ fontSize: "12px", color: "#5E5346" }}>
              Opens a chat with +91 79902 44083 · Mon–Sat, 9 AM–6 PM
            </span>
            <ol
              style={{
                margin: "6px 0 0",
                padding: "16px 0 0",
                listStyle: "none",
                width: "100%",
                borderTop: "1px solid #EADFCB",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                textAlign: "left",
                fontSize: "14px",
              }}
            >
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span
                  style={{
                    flexShrink: "0",
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "#1F7A4D",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  ✓
                </span>
                Request received
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span
                  style={{
                    flexShrink: "0",
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "#F3E6CC",
                    color: "#6B4A14",
                    fontSize: "12px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  2
                </span>
                Quote &amp; design ideas on WhatsApp within 15 min
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span
                  style={{
                    flexShrink: "0",
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "#F3E6CC",
                    color: "#6B4A14",
                    fontSize: "12px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  3
                </span>
                Free design call at a time that suits you
              </li>
            </ol>
          </div>
        )}
      </div>
    </>
  );
}
