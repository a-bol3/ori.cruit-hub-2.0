import Link from "next/link";
import { notFound } from "next/navigation";
import { apiFetch, type Candidate } from "@/lib/api";

type CandidateDetailPageProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

export default async function CandidateDetailPage({
  params,
}: CandidateDetailPageProps) {
  const { locale, id } = await params;

  let candidate: Candidate | null = null;

  try {
    candidate = await apiFetch<Candidate>(`/candidates/${id}`);
  } catch (error) {
    notFound();
  }

  if (!candidate) {
    notFound();
  }

  const fullName = [candidate.firstName, candidate.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8">
      <div>
        <Link
          href={`/${locale}/candidates`}
          className="text-sm text-gray-600 underline-offset-4 hover:underline"
        >
          ← Back to candidates
        </Link>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
              Candidate profile
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
              {fullName || "Unnamed candidate"}
            </h1>

            <p className="max-w-2xl text-sm text-gray-600">
              This page shows the candidate detail connected directly to the API.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
            <span className="font-medium text-gray-900">ID:</span> {candidate.id}
          </div>
        </div>

        <div className="grid gap-6 py-6 md:grid-cols-2">
          <DetailCard
            title="Basic information"
            rows={[
              {
                label: "First name",
                value: candidate.firstName || "—",
              },
              {
                label: "Last name",
                value: candidate.lastName || "—",
              },
              {
                label: "Email",
                value: candidate.email || "—",
              },
              {
                label: "Phone",
                value: candidate.phone || "—",
              },
            ]}
          />

          <DetailCard
            title="Communication"
            rows={[
              {
                label: "Preferred language",
                value: candidate.preferredCommunicationLanguage || "—",
              },
              {
                label: "Secondary language",
                value: candidate.secondaryCommunicationLanguage || "—",
              },
            ]}
          />
        </div>

        <div className="grid gap-6 border-t border-gray-100 pt-6 md:grid-cols-2">
          <DetailCard
            title="System timestamps"
            rows={[
              {
                label: "Created at",
                value: formatDateTime(candidate.createdAt),
              },
              {
                label: "Updated at",
                value: formatDateTime(candidate.updatedAt),
              },
            ]}
          />

          <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h2 className="text-base font-semibold text-gray-900">Next step</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Once this detail page is working, the next safe step is adding tabs
              for timeline, documents, data, and actions without changing the
              routing structure.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

type DetailRow = {
  label: string;
  value: string;
};

type DetailCardProps = {
  title: string;
  rows: DetailRow[];
};

function DetailCard({ title, rows }: DetailCardProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
      <h2 className="text-base font-semibold text-gray-900">{title}</h2>

      <div className="mt-4 divide-y divide-gray-200">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 py-3 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4"
          >
            <div className="text-sm font-medium text-gray-500">{row.label}</div>
            <div className="text-sm text-gray-900 break-words">{row.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function formatDateTime(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}