"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { specialties } from "../../lib/content";
import { budgets, validateInquiry, type InquiryErrors } from "../../lib/inquiries";

export default function InquiryForm({ initialService, project }: { initialService?: string; project?: { slug: string; name: string } }) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [receipt, setReceipt] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  function showErrors(nextErrors: InquiryErrors) {
    setErrors(nextErrors);
    requestAnimationFrame(() => summary.current?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const { inquiry, errors: checked } = validateInquiry(values);
    if (Object.keys(checked).length) {
      showErrors(checked);
      return;
    }
    pending.current = true;
    setSending(true);
    setErrors({});
    setReceipt(null);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, website: values.website }),
      });
      const answer = await response.json();
      if (response.status !== 201 || typeof answer.id !== "string") {
        showErrors(answer.errors || { form: answer.message || "Your inquiry could not be saved. Please try again." });
      } else {
        form.reset();
        setReceipt(answer.id);
        requestAnimationFrame(() => summary.current?.focus());
      }
    } catch {
      showErrors({ form: "The inquiry service could not be reached. Your details are still here, so you can try again." });
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  function fieldError(field: keyof InquiryErrors) {
    return errors[field] ? <span className="field-error" id={`${field}-error`}>{errors[field]}</span> : null;
  }

  function errorProps(field: keyof InquiryErrors) {
    return errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};
  }

  return <form className="inquiry-form" onSubmit={submit} method="post" action="/api/inquiries" noValidate>
    <noscript><p>Enable JavaScript to send an inquiry through this form.</p></noscript>
    {project && <p className="related-project">Related project <strong>{project.name}</strong></p>}
    <input type="hidden" name="project" value={project?.slug || ""} />
    <div className="form-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="form-status" ref={summary} tabIndex={-1}>
      {receipt && <p role="status">Your inquiry has been received. Reference <strong>{receipt}</strong>.</p>}
      {Object.keys(errors).length > 0 && <p role="alert">{errors.form || errors.project || "Review the highlighted fields and try again."}</p>}
    </div>
    <fieldset className="form-grid" disabled={sending} aria-label="Inquiry details">
      <div className="form-field">
        <label htmlFor="inquiry-name">Name</label>
        <input id="inquiry-name" name="name" required maxLength={100} autoComplete="name" {...errorProps("name")} />
        {fieldError("name")}
      </div>
      <div className="form-field">
        <label htmlFor="inquiry-email">Email</label>
        <input id="inquiry-email" name="email" type="email" required maxLength={254} autoComplete="email" {...errorProps("email")} />
        {fieldError("email")}
      </div>
      <div className="form-field">
        <label htmlFor="inquiry-service">Service</label>
        <select id="inquiry-service" name="service" defaultValue={initialService || ""} required {...errorProps("service")}>
          <option value="">Select a service</option>
          {specialties.map(service => <option key={service}>{service}</option>)}
        </select>
        {fieldError("service")}
      </div>
      <div className="form-field">
        <label htmlFor="inquiry-location">Project location <span className="optional">(optional)</span></label>
        <input id="inquiry-location" name="location" maxLength={140} {...errorProps("location")} />
        {fieldError("location")}
      </div>
      <div className="form-field full-field">
        <label htmlFor="inquiry-budget">Estimated budget in USD <span className="optional">(optional)</span></label>
        <select id="inquiry-budget" name="budget" defaultValue="" {...errorProps("budget")}>
          <option value="">Select a range</option>
          {budgets.map(budget => <option key={budget}>{budget}</option>)}
        </select>
        {fieldError("budget")}
      </div>
      <div className="form-field full-field">
        <label htmlFor="inquiry-message">Tell us about your project</label>
        <textarea id="inquiry-message" name="message" rows={6} minLength={20} maxLength={2400} required
          placeholder="What are you planning, and when would you like to begin?" {...errorProps("message")} />
        {fieldError("message")}
      </div>
    </fieldset>
    <div className="form-actions">
      <button className="button button-dark" type="submit" disabled={sending}>{sending ? "Sending…" : "Send inquiry"}</button>
      <Link className="text-link" href="/privacy">How we use your information</Link>
    </div>
  </form>;
}
