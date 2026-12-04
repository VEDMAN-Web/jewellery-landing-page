const cookie = (name: string): string => {
  const hit = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`));
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : "";
};

/** UTM tags, Meta click id and Meta browser cookies, sent along with the lead. */
export function collectTracking() {
  const q = new URLSearchParams(window.location.search);
  const fbclid = q.get("fbclid") ?? "";
  const fbc = cookie("_fbc") || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : "");
  return {
    utm: {
      source: q.get("utm_source") ?? "",
      medium: q.get("utm_medium") ?? "",
      campaign: q.get("utm_campaign") ?? "",
      content: q.get("utm_content") ?? "",
      term: q.get("utm_term") ?? "",
    },
    fbclid,
    fbp: cookie("_fbp"),
    fbc,
  };
}
