import { fetchLatestLeads } from "@/lib/leads-store";

export const dynamic = "force-dynamic";

const COLUMNS = ["createdAt", "fullname", "phone", "business", "email", "package", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Quotes a CSV cell and neutralises spreadsheet formulas (=, +, -, @ at the start). */
const csvCell = (value: string): string => {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  const result = await fetchLatestLeads();
  if (!result.ok) {
    const message = result.reason === "not-configured" ? "MONGODB_URI is not set." : "Could not read leads.";
    return new Response(message, { status: result.reason === "not-configured" ? 503 : 500 });
  }

  const rows = result.leads.map((l) =>
    [
      l.createdAt.toISOString(),
      l.fullname,
      l.phone,
      l.business,
      l.email ?? "",
      l.package,
      l.utm?.source ?? "",
      l.utm?.medium ?? "",
      l.utm?.campaign ?? "",
      l.utm?.content ?? "",
      l.utm?.term ?? "",
    ]
      .map(csvCell)
      .join(","),
  );

  return new Response(`﻿${[COLUMNS.join(","), ...rows].join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="leads.csv"',
      "Cache-Control": "no-store",
    },
  });
}
