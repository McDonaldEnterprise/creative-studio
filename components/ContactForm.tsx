"use client";

import { FormEvent, useState } from "react";
import { mailtoHref } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({
  serviceNames,
  contactEmail,
}: {
  serviceNames: string[];
  contactEmail: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const emailLink = mailtoHref(contactEmail);
  const options = [...serviceNames, "Something else"];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          interest: String(data.get("interest") ?? ""),
          message: String(data.get("message") ?? ""),
          company_website: String(data.get("company_website") ?? ""),
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setMessage(payload?.error || "The message did not send. Try again in a moment.");
        return;
      }
      form.reset();
      setStatus("sent");
      setMessage("Sent. The studio has the note.");
    } catch {
      setStatus("error");
      setMessage("The message did not send. Check the connection and try again.");
    }
  }

  return (
    <div className="contact-layout">
      <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
        <div className="form-row">
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={160} />
          </label>
        </div>
        <label>
          What do you need
          <select name="interest" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea name="message" required minLength={10} maxLength={5000} />
        </label>
        <div className="hp" aria-hidden="true">
          <label>
            Company website
            <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button className="btn btn-cobalt" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send"}
        </button>
        <p className={`form-status ${status === "sent" ? "ok" : "err"}`} role="status">
          {message}
        </p>
      </form>
      {emailLink ? (
        <p className="email-line">
          Or write directly: <a href={emailLink}>{contactEmail.trim()}</a>
        </p>
      ) : null}
    </div>
  );
}
