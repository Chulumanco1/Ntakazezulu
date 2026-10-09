"use client";

import { useState } from "react";
import { site } from "../lib/site";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not send");
      }
      setStatus("sent");
      setForm({ name: "", email: "", phone: "", service: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
      setError(
        err.message === "Failed to fetch"
          ? "Network error. Call or WhatsApp us instead."
          : "The form could not send. Email or WhatsApp us and we will still get back to you."
      );
    }
  };

  const field =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brick";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="company"
        value={form.company}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Name
          <input
            required
            name="name"
            value={form.name}
            onChange={onChange}
            className={`mt-1 ${field}`}
          />
        </label>
        <label className="block text-sm">
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={onChange}
            className={`mt-1 ${field}`}
          />
        </label>
      </div>
      <label className="block text-sm">
        Email
        <input
          required
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          className={`mt-1 ${field}`}
        />
      </label>
      <label className="block text-sm">
        What do you need?
        <input
          name="service"
          value={form.service}
          onChange={onChange}
          placeholder="Paving, plumbing, solar…"
          className={`mt-1 ${field}`}
        />
      </label>
      <label className="block text-sm">
        Message
        <textarea
          required
          name="message"
          rows={6}
          value={form.message}
          onChange={onChange}
          className={`mt-1 ${field}`}
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-brick px-5 py-3 font-medium text-white hover:bg-brick-dark disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "sent" && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">
          Thanks — we will get back to you. If it is urgent, call or WhatsApp.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}{" "}
          <a className="underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      )}
    </form>
  );
}

