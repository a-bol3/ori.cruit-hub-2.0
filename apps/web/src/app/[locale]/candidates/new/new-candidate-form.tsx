"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, Candidate } from "@/lib/api";

type Props = {
  locale: string;
};

export default function NewCandidateForm({ locale }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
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
      const created = await apiFetch<Candidate>("/candidates", {
        method: "POST",
        json: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
        },
      });

      setSuccess("Candidate created successfully.");
      router.push(`/${locale}/candidates/${created.id}`);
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
      <div>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
          First name
        </label>
        <input
          value={form.firstName}
          onChange={(e) => updateField("firstName", e.target.value)}
          placeholder="Abad"
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
          Last name
        </label>
        <input
          value={form.lastName}
          onChange={(e) => updateField("lastName", e.target.value)}
          placeholder="Bolaños"
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          placeholder="abad@example.com"
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>
          Phone
        </label>
        <input
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          placeholder="+48500111222"
          style={inputStyle}
          required
        />
      </div>

      {error ? (
        <div
          style={{
            background: "#fff1f2",
            color: "#b42318",
            border: "1px solid #fecdca",
            padding: "12px",
            borderRadius: "10px",
          }}
        >
          {error}
        </div>
      ) : null}

      {success ? (
        <div
          style={{
            background: "#ecfdf3",
            color: "#027a48",
            border: "1px solid #abefc6",
            padding: "12px",
            borderRadius: "10px",
          }}
        >
          {success}
        </div>
      ) : null}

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
        {loading ? "Creating..." : "Create candidate"}
      </button>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "10px",
  border: "1px solid #d0d5dd",
  outline: "none",
};