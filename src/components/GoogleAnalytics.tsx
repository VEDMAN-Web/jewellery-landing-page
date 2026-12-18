import Script from "next/script";

// This site's Google Analytics property. NEXT_PUBLIC_GA_ID can replace it; set it to "off" to turn it off.
const GA_ID = (process.env.NEXT_PUBLIC_GA_ID ?? "G-BMSQE0DE7D").trim();
// Only an ID of this shape is ever put into the inline script.
const VALID_ID = /^G-[A-Z0-9]{4,16}$/.test(GA_ID);

/** Google Analytics page views. Renders nothing without a valid ID. */
export function GoogleAnalytics() {
  if (!VALID_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
