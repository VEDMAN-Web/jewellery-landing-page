"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { slides } from "@/lib/site-data";

const N = slides.length;
const SLIDE_MS = 640;
const AUTOPLAY_MS = 4500;
// Three copies of the slides give an infinite loop; the index is silently reset after each move.
const cards = [...slides, ...slides, ...slides].map((s, k) => ({
  ...s,
  loading: k >= N && k < N + 3 ? ("eager" as const) : ("lazy" as const),
}));

export function PortfolioCarousel() {
  const [idx, setIdx] = useState(N);
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  const idxRef = useRef(N);
  const busy = useRef(false);
  const fixTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchX = useRef<number | null>(null);

  const step = useCallback((dir: number) => {
    if (busy.current) return;
    busy.current = true;
    idxRef.current += dir;
    setIdx(idxRef.current);
    setAnim(true);
    if (fixTimer.current) clearTimeout(fixTimer.current);
    fixTimer.current = setTimeout(() => {
      const k = idxRef.current;
      if (k >= 2 * N || k < N) {
        idxRef.current = k >= 2 * N ? k - N : k + N;
        setIdx(idxRef.current);
        setAnim(false);
      }
      busy.current = false;
    }, SLIDE_MS);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => step(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, step]);

  useEffect(
    () => () => {
      if (fixTimer.current) clearTimeout(fixTimer.current);
    },
    [],
  );

  const pause = () => setPaused(true);
  const prev = () => {
    pause();
    step(-1);
  };
  const next = () => {
    pause();
    step(1);
  };
  const touchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };
  const touchEnd = (e: TouchEvent) => {
    const start = touchX.current;
    touchX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (start == null || end == null) return;
    const dx = end - start;
    if (Math.abs(dx) > 40) {
      pause();
      step(dx < 0 ? 1 : -1);
    }
  };

  const active = ((idx % N) + N) % N;
  const trackX = `translateX(calc(${idx} * -1 * (100% + 24px) / var(--pv)))`;
  const trans = anim ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";
  const dots = slides.map((s, k) => ({
    go: () => {
      idxRef.current = N + k;
      setIdx(N + k);
      setAnim(true);
      setPaused(true);
    },
    label: "Show " + s.name,
    w: k === active ? "28px" : "10px",
    bg: k === active ? "#8A6420" : "#D9CBB0",
  }));

  return (
    <>
      <section
        id="work"
        style={{
          padding: "clamp(40px, 4.5cqw, 64px) 20px",
          background: "linear-gradient(180deg, #FFFFFF 0%, #F8F1E6 100%)",
          scrollMarginTop: "70px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "30px",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "680px" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#8A6420",
                }}
              >
                Our work &amp; design styles
              </span>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(34px, 4.2cqw, 54px)",
                  fontWeight: "600",
                  lineHeight: "1.08",
                }}
              >
                We can build a website like these for you
              </h2>
              <p style={{ margin: "0", fontSize: "16px", color: "#5E5346", lineHeight: "1.6" }}>
                Bridal gold, diamonds, silver or fine jewellery. Pick the style that fits your brand.
              </p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="btn"
                type="button"
                onClick={prev}
                aria-label="Previous websites"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  border: "1px solid #D9CBB0",
                  background: "#FFFFFF",
                  boxShadow: "0 6px 18px rgba(43,33,24,0.1)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2B2118",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6"></path>
                </svg>
              </button>
              <button
                className="btn"
                type="button"
                onClick={next}
                aria-label="Next websites"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  border: "0",
                  background: "linear-gradient(135deg, #7A5618 0%, #94692A 45%, #B88A3A 55%, #6B4A14 100%)",
                  boxShadow: "0 8px 20px rgba(107,74,20,0.3)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </button>
            </div>
          </div>
          <div
            className="car reveal"
            onTouchStart={touchStart}
            onTouchEnd={touchEnd}
            onMouseEnter={pause}
            style={{ position: "relative", overflow: "hidden", margin: "-12px 0", padding: "12px 0 20px" }}
          >
            <div
              style={{
                display: "flex",
                gap: "24px",
                transform: trackX,
                transition: trans,
                willChange: "transform",
              }}
            >
              {cards.map((s, k) => (
                <div
                  key={k}
                  className="lift"
                  style={{
                    flex: "0 0 calc((100% - (var(--pv) - 1) * 24px) / var(--pv))",
                    minWidth: "0",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: "20px",
                    overflow: "hidden",
                    background: "#FFFFFF",
                    border: "1px solid #E8DCC6",
                    boxShadow: "0 8px 22px rgba(43,33,24,0.08)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "9px 12px",
                      background: "#F3ECDF",
                      borderBottom: "1px solid #E8DCC6",
                    }}
                  >
                    <span
                      style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#E3B3A6" }}
                    ></span>
                    <span
                      style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#E8D29C" }}
                    ></span>
                    <span
                      style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#B9D3B0" }}
                    ></span>
                    <span
                      style={{
                        marginLeft: "8px",
                        padding: "3px 10px",
                        borderRadius: "999px",
                        background: "#FFFFFF",
                        fontSize: "11px",
                        color: "#5E5346",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {s.url}
                    </span>
                  </div>
                  <Image
                    src={s.img}
                    alt={s.alt}
                    width={1520}
                    height={730}
                    loading={s.loading}
                    sizes="(max-width: 640px) 90vw, (max-width: 1020px) 45vw, 384px"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      aspectRatio: "1520 / 730",
                      objectFit: "cover",
                      objectPosition: "top",
                      background: "#EFE6D6",
                    }}
                  />
                  <div
                    style={{
                      padding: "18px 20px 20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      flex: "1",
                    }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: s.tagBg,
                          color: s.tagInk,
                          fontSize: "10px",
                          fontWeight: "700",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                        }}
                      >
                        {s.tag}
                      </span>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background: "#FBF4E6",
                          border: "1px solid #E8DCC6",
                          color: "#6B4A14",
                          fontSize: "10px",
                          fontWeight: "700",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        Fits {s.fits}
                      </span>
                    </div>
                    <h3
                      style={{
                        margin: "0",
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "28px",
                        fontWeight: "600",
                        lineHeight: "1.1",
                      }}
                    >
                      {s.name}
                    </h3>
                    <p
                      style={{
                        margin: "0",
                        fontSize: "14px",
                        color: "#4A4036",
                        lineHeight: "1.55",
                        flex: "1",
                      }}
                    >
                      {s.desc}
                    </p>
                    <a
                      href={s.href}
                      target={s.target}
                      rel="noopener"
                      style={{
                        alignSelf: "flex-start",
                        display: "inline-flex",
                        alignItems: "center",
                        minHeight: "44px",
                        fontSize: "14px",
                        fontWeight: "700",
                        color: "#6B4A14",
                        textDecoration: "none",
                      }}
                    >
                      {s.cta}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "2px" }}>
            {dots.map((d) => (
              <button
                key={d.label}
                type="button"
                onClick={d.go}
                aria-label={d.label}
                style={{
                  width: "36px",
                  height: "36px",
                  border: "0",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: "6px",
                    width: d.w,
                    borderRadius: "999px",
                    background: d.bg,
                    transition: "width 300ms ease, background 300ms ease",
                  }}
                ></span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
