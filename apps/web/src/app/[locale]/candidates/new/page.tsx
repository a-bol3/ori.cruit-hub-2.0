import Link from "next/link";
import NewCandidateForm from "./new-candidate-form";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function NewCandidatePage({ params }: PageProps) {
  const { locale } = await params;

  return (
    <main style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <Link
          href={`/${locale}/candidates`}
          style={{ textDecoration: "none", color: "#555" }}
        >
          ← Back to candidates
        </Link>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>New candidate</h1>
        <p style={{ color: "#666" }}>
          Create a candidate using the backend API.
        </p>
      </div>

      <NewCandidateForm locale={locale} />
    </main>
  );
}