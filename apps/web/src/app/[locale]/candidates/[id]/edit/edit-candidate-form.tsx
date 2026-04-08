"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

type Props = {
  locale: string;
  candidate: Record<string, any>;
};

export default function EditCandidateForm({ locale, candidate }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: candidate.firstName ?? "",
    middleName: candidate.middleName ?? "",
    lastName: candidate.lastName ?? "",
    secondLastName: candidate.secondLastName ?? "",
    email: candidate.email ?? "",
    phonePrimary: candidate.phonePrimary ?? candidate.phone ?? "",
    phoneSecondary: candidate.phoneSecondary ?? "",
    nationality: candidate.nationality ?? "",
    currentCountry: candidate.currentCountry ?? "",
    currentCity: candidate.currentCity ?? "",
    primaryLanguage: candidate.primaryLanguage ?? "",
    secondaryLanguage: candidate.secondaryLanguage ?? "",
    notesInternal: candidate.notesInternal ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function updateField(name: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await apiFetch(`/candidates/${candidate.id}`, {
        method: "PATCH",
        json: form,
      });

      setSuccess("Candidate updated successfully.");
      router.push(`/${locale}/candidates/${candidate.id}`);
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "16px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
        padding: "20px",
        background: "#fff",
      }}
    >
      <div style={grid2}>
        <Field label="First name">
          <input value={form.firstName} onChange={(e) => updateField("firstName", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Middle name">
          <input value={form.middleName} onChange={(e) => updateField("middleName", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <div style={grid2}>
        <Field label="Last name">
          <input value={form.lastName} onChange={(e) => updateField("lastName", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Second last name">
          <input value={form.secondLastName} onChange={(e) => updateField("secondLastName", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <div style={grid2}>
        <Field label="Email">
          <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Primary phone">
          <input value={form.phonePrimary} onChange={(e) => updateField("phonePrimary", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <div style={grid2}>
        <Field label="Secondary phone">
          <input value={form.phoneSecondary} onChange={(e) => updateField("phoneSecondary", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Nationality">
          <input value={form.nationality} onChange={(e) => updateField("nationality", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <div style={grid2}>
        <Field label="Current country">
          <input value={form.currentCountry} onChange={(e) => updateField("currentCountry", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Current city">
          <input value={form.currentCity} onChange={(e) => updateField("currentCity", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <div style={grid2}>
        <Field label="Primary language">
          <input value={form.primaryLanguage} onChange={(e) => updateField("primaryLanguage", e.target.value)} style={inputStyle} />
        </Field>
        <Field label="Secondary language">
          <input value={form.secondaryLanguage} onChange={(e) => updateField("secondaryLanguage", e.target.value)} style={inputStyle} />
        </Field>
      </div>

      <Field label="Internal notes">
        <textarea
          value={form.notesInternal}
          onChange={(e) => updateField("notesInternal", e.target.value)}
          style={{ ...inputStyle, minHeight: 140, resize: "vertical" }}
        />
      </Field>

      {error ? <Message tone="error">{error}</Message> : null}
      {success ? <Message tone="success">{success}</Message> : null}

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "12px 16px",
          borderRadius: "10px",
          border: "none",
          background: "#111",
          color: "#fff",
          fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function Message({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: React.ReactNode;
}) {
  const styles =
    tone === "error"
      ? {
          background: "#fff1f2",
          color: "#b42318",
          border: "1px solid #fecdca",
        }
      : {
          background: "#ecfdf3",
          color: "#027a48",
          border: "1px solid #abefc6",
        };

  return (
    <div style={{ ...styles, padding: "12px", borderRadius: "10px" }}>
      {children}
    </div>
  );
}

const grid2: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "16px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "10px",
  border: "1px solid #d0d5dd",
  outline: "none",
};