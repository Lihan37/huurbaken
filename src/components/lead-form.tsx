"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck, LoaderCircle, CircleAlert } from "lucide-react";
import { content } from "@/lib/content";
import { href, type Locale } from "@/lib/routes";
import { leadSchema, fieldErrors } from "@/lib/lead-schema";
export function LeadForm({
  locale,
  configured,
}: {
  locale: Locale;
  configured: boolean;
}) {
  const d = content[locale].contact;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const status = useRef<HTMLDivElement>(null);
  function translated(code: string) {
    return (d[code as keyof typeof d] as string) || d.required;
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const payload = { ...data, locale, consent: data.consent === "on" };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const fields = fieldErrors(parsed.error);
      setErrors(fields);
      setMessage(d.invalid);
      setState("error");
      (form.elements.namedItem(Object.keys(fields)[0]) as HTMLElement)?.focus();
      return;
    }
    setErrors({});
    setMessage("");
    setState("loading");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (response.status === 201 && result.ok) {
        setState("success");
        form.reset();
        setTimeout(() => status.current?.focus(), 0);
      } else {
        setErrors(result.fields || {});
        setMessage(translated(result.code || "error"));
        setState("error");
      }
    } catch {
      setMessage(d.error);
      setState("error");
    }
  }
  function field(name: string, label: string, type = "text", required = false) {
    const helper =
      name === "email"
        ? d.emailHelp
        : name === "phone"
          ? d.phoneHelp
          : name === "city"
            ? d.cityHelp
            : undefined;
    return (
      <div className="field">
        <label htmlFor={name}>
          {label}
          {required ? (
            " *"
          ) : (
            <span className="optional-label">{content[locale].optional}</span>
          )}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          min={type === "number" ? 1 : undefined}
          max={
            name === "size" ? 10000000 : name === "units" ? 100000 : undefined
          }
          step={type === "number" ? 1 : undefined}
          maxLength={name === "email" ? 254 : name === "phone" ? 20 : 100}
          autoComplete={
            name === "name"
              ? "name"
              : name === "email"
                ? "email"
                : name === "phone"
                  ? "tel"
                  : "off"
          }
          aria-invalid={!!errors[name]}
          aria-describedby={
            ["email", "phone", "city"].includes(name)
              ? `${name}-help${errors[name] ? ` ${name}-error` : ""}`
              : errors[name]
                ? `${name}-error`
                : undefined
          }
        />
        {helper && (
          <span className="field-help" id={`${name}-help`}>
            {helper}
          </span>
        )}
        {errors[name] && (
          <span className="field-error" id={`${name}-error`}>
            {translated(errors[name])}
          </span>
        )}
      </div>
    );
  }
  function select(
    name: string,
    label: string,
    labels: string[],
    values: string[],
    required = false,
  ) {
    return (
      <div className="field">
        <label htmlFor={name}>
          {label}
          {required ? (
            " *"
          ) : (
            <span className="optional-label">{content[locale].optional}</span>
          )}
        </label>
        <select
          id={name}
          name={name}
          required={required}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          defaultValue=""
        >
          <option value="">{d.choose}</option>
          {labels.map((l, i) => (
            <option key={values[i]} value={values[i]}>
              {l}
            </option>
          ))}
        </select>
        {errors[name] && (
          <span className="field-error" id={`${name}-error`}>
            {translated(errors[name])}
          </span>
        )}
      </div>
    );
  }
  if (state === "success")
    return (
      <div ref={status} tabIndex={-1} role="status" className="form-success">
        <span className="success-icon">
          <Check size={32} />
        </span>
        <h2>{d.successTitle}</h2>
        <p>{d.success}</p>
        <button
          className="button primary"
          onClick={() => {
            setState("idle");
            setMessage("");
          }}
        >
          {d.again}
        </button>
      </div>
    );
  return (
    <div className="lead-form-wrap">
      <div className="form-intro">
        <p className="eyebrow">{d.formLabel}</p>
        <h2>{d.titleForm}</h2>
        <p className="form-subtitle">{d.subtitle}</p>
      </div>
      {!configured && (
        <div className="config-notice">
          <CircleAlert size={19} />
          <p>{d.unavailable}</p>
        </div>
      )}
      <form onSubmit={submit} noValidate>
        <fieldset disabled={state === "loading"}>
          <legend>{d.yourDetails}</legend>
          <div className="form-grid">
            {field("name", d.name, "text", true)}
            {field("email", d.email, "email", true)}
            {field("phone", d.phone, "tel", true)}
            {select("preferred", d.preferred, d.methods, ["email", "phone"])}
          </div>
        </fieldset>
        <fieldset disabled={state === "loading"}>
          <legend>{d.propertyDetails}</legend>
          <div className="form-grid">
            {field("city", d.city, "text", true)}
            {select(
              "type",
              d.type,
              d.types,
              ["apartment", "house", "building", "portfolio"],
              true,
            )}
            {select(
              "rental",
              d.rental,
              d.rentals,
              ["rented", "partial", "vacant"],
              true,
            )}
          </div>
        </fieldset>
        <fieldset className="optional-section" disabled={state === "loading"}>
          <legend>
            {d.extra}
            <span className="optional-label">{content[locale].optional}</span>
          </legend>
          <p className="extra-help">{d.extraHelp}</p>
          <div className="form-grid">
            {field("size", d.size, "number")}
            {field("units", d.units, "number")}
          </div>
          <div className="field">
            <label htmlFor="message">{d.message}</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              maxLength={3000}
              aria-invalid={!!errors.message}
              aria-describedby={`message-help${errors.message ? " message-error" : ""}`}
            />
            <span id="message-help" className="field-help">
              {d.messageHelp}
            </span>
            {errors.message && (
              <span id="message-error" className="field-error">
                {translated(errors.message)}
              </span>
            )}
          </div>
        </fieldset>
        <fieldset disabled={state === "loading"}>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div className="consent">
            <input
              type="checkbox"
              name="consent"
              id="consent"
              required
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <label htmlFor="consent">
              {d.consent}{" "}
              <Link href={href(locale, "privacy")}>{d.privacyLink}</Link>
            </label>
          </div>
          {errors.consent && (
            <span id="consent-error" className="field-error">
              {translated(errors.consent)}
            </span>
          )}
        </fieldset>
        {message && (
          <div className="form-alert" role="alert">
            {message}
          </div>
        )}
        <button
          className="button primary submit-button"
          type="submit"
          disabled={state === "loading"}
        >
          {state === "loading" && (
            <LoaderCircle size={18} className="spinner" />
          )}
          {state === "loading" ? d.submitting : d.submit}
        </button>
        <p className="form-safety">
          <ShieldCheck size={16} />
          {d.safety}
        </p>
      </form>
      <p className="form-demo-note">{d.demoNote}</p>
    </div>
  );
}
