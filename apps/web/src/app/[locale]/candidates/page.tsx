import Link from "next/link";
import { apiFetch, Candidate } from "@/lib/api";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function CandidatesPage({ params }: PageProps) {
  const { locale } = await params;
  const candidates = await apiFetch<Candidate[]>("/candidates");

  return (
    <main style={{ padding: "24px", maxWidth: "960px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>Candidates</h1>
          <p style={{ color: "#666" }}>
            Minimal candidate list connected to the backend API.
          </p>
        </div>

        <Link
          href={`/${locale}/candidates/new`}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            textDecoration: "none",
            background: "#111",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          New candidate
        </Link>
      </div>

      {candidates.length === 0 ? (
        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: "12px",
            padding: "20px",
            background: "#fafafa",
          }}
        >
          No candidates yet.
        </div>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {candidates.map((candidate) => (
            <Link
              key={candidate.id}
              href={`/${locale}/candidates/${candidate.id}`}
              style={{
                display: "block",
                border: "1px solid #e5e5e5",
                borderRadius: "12px",
                padding: "16px",
                textDecoration: "none",
                color: "inherit",
                background: "#fff",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
                {candidate.firstName || "Unknown"} {candidate.lastName || ""}
              </div>

              <div style={{ marginTop: "8px", color: "#666" }}>
                <div>Email: {candidate.email || "—"}</div>
                <div>Phone: {candidate.phone || "—"}</div>
              </div>

              <div style={{ marginTop: "10px", fontSize: "0.875rem", color: "#888" }}>
                ID: {candidate.id}
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}