import Link from "next/link";
import EditCandidateForm from "./edit-candidate-form";
import { apiFetch, Candidate } from "@/lib/api";

type PageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export default async function EditCandidatePage({ params }: PageProps) {
  const { locale, id } = await params;
  const candidate = await apiFetch<Candidate & Record<string, any>>(`/candidates/${id}`);

  return (
    <main style={{ padding: "24px", maxWidth: "920px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <Link
          href={`/${locale}/candidates/${id}`}
          style={{ textDecoration: "none", color: "#555" }}
        >
          ← Back to candidate
        </Link>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>Edit candidate</h1>
        <p style={{ color: "#666" }}>
          Update candidate profile data and save it directly to the API.
        </p>
      </div>

      <EditCandidateForm locale={locale} candidate={candidate} />
    </main>
  );
}