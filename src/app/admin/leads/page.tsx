import type { Metadata } from "next";
import { fetchLatestLeads } from "@/lib/leads-store";
import { PHONE_E164 } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Leads (admin)",
  robots: { index: false, follow: false },
};

const cell = { padding: "10px 12px", borderBottom: "1px solid #EADFCB", textAlign: "left", verticalAlign: "top" } as const;
const formatDate = (d: Date) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(d);
// Same normalised number as the stored phone, in wa.me format (digits only).
const waDigits = (phone: string) => phone.replace(/\D/g, "") || PHONE_E164;

export default async function AdminLeadsPage() {
  const result = await fetchLatestLeads();

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px", fontFamily: "var(--font-montserrat), system-ui, sans-serif", color: "#2B2118" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Leads</h1>
        <a href="/admin/leads.csv" style={{ color: "#6B4A14", fontWeight: 700 }}>Download CSV</a>
      </div>

      {!result.ok ? (
        <p role="alert" style={{ color: "#9B2C2C", fontWeight: 600 }}>
          {result.reason === "not-configured"
            ? "MONGODB_URI is not set, so no leads can be shown."
            : "Could not read leads from the database. Check the server logs."}
        </p>
      ) : result.leads.length === 0 ? (
        <p>No leads yet.</p>
      ) : (
        <div style={{ overflowX: "auto", marginTop: 16 }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
            <thead>
              <tr>
                {["Date", "Name", "Phone", "Business", "Email", "Package", "utm_campaign"].map((h) => (
                  <th key={h} style={{ ...cell, background: "#F3ECDF" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.leads.map((l) => (
                <tr key={l.eventId}>
                  <td style={cell}>{formatDate(l.createdAt)}</td>
                  <td style={cell}>{l.fullname}</td>
                  <td style={cell}>
                    <a href={`https://wa.me/${waDigits(l.phone)}`} target="_blank" rel="noopener noreferrer" style={{ color: "#1F6B45", fontWeight: 600 }}>
                      {l.phone}
                    </a>
                  </td>
                  <td style={cell}>{l.business}</td>
                  <td style={cell}>{l.email}</td>
                  <td style={cell}>{l.package}</td>
                  <td style={cell}>{l.utm?.campaign}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
