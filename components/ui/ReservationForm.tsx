"use client";

import { useState, FormEvent } from "react";
import { ReservationDetails } from "@/types";

const initialState: ReservationDetails = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  notes: "",
};

export default function ReservationForm() {
  const [form, setForm] = useState<ReservationDetails>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save your reservation"
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="ticket px-8 py-10 text-center">
        <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
          Ticket confirmed
        </p>
        <h3 className="mt-3 font-display text-2xl italic text-ink">
          See you on {form.date || "your chosen date"}, {form.name.split(" ")[0] || "friend"}.
        </h3>
        <p className="mt-3 font-body text-sm text-smoke">
          A confirmation will land in {form.email || "your inbox"} once our
          reservations desk is fully wired up.
        </p>
        <button
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="mt-6 font-mono text-xs uppercase tracking-widest2 text-ember hover:text-brass"
        >
          Book another table
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name">
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Rhea Kapadia"
            className="input"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98200 11234"
            className="input"
          />
        </Field>
      </div>

      <Field label="Email">
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="input"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Date">
          <input
            required
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input"
          />
        </Field>
        <Field label="Time">
          <input
            required
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="input"
          />
        </Field>
        <Field label="Guests">
          <select
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="input"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Notes (optional)">
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Allergies, occasions, seating preference…"
          className="input resize-none"
        />
      </Field>

      {error && (
        <p className="font-mono text-xs text-ember">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 rounded-sm bg-ember px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-ash transition-colors hover:bg-ink disabled:opacity-60"
      >
        {loading ? "Saving…" : "Confirm reservation"}
      </button>

      <style jsx global>{`
        .input {
          width: 100%;
          border: 1px solid rgba(168, 130, 58, 0.35);
          background: #fbf8f1;
          padding: 0.7rem 0.9rem;
          font-family: var(--font-public-sans), sans-serif;
          font-size: 0.9rem;
          color: #26241f;
          border-radius: 2px;
        }
        .input:focus {
          outline: 2px solid #bf4e30;
          outline-offset: 2px;
        }
      `}</style>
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
    <label className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest2 text-smoke">
        {label}
      </span>
      {children}
    </label>
  );
}
