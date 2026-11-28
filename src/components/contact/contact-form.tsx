"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import { Button } from "@/components/ui/button-link";
import { FORM_FIELDS, FORM_STATUS, TEAM_SIZES } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";
import type { EnquiryField } from "@/lib/contact-schema";

const INITIAL: EnquiryState = { status: "idle" };

const inputClass =
  "mt-2 block min-h-12 w-full rounded-brand border border-muted bg-bg px-4 py-2.5 text-base text-ink aria-invalid:border-2 aria-invalid:border-heading";

type FieldProps = {
  name: EnquiryField;
  state: EnquiryState;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  children?: React.ReactNode;
};

function Field({ name, state, type = "text", autoComplete, multiline, children }: FieldProps) {
  const meta = FORM_FIELDS[name];
  const error = state.status === "invalid" ? state.errors[name] : undefined;
  const value = state.status === "invalid" ? state.values[name] : undefined;
  const required = "required" in meta && meta.required;
  const hint = "hint" in meta ? meta.hint : undefined;
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  const common = {
    id: name,
    name,
    required,
    defaultValue: value,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: inputClass,
  };

  return (
    <div className={multiline ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="font-semibold text-heading">
        {meta.label}
        {required ? (
          <>
            {" "}
            <span className="ml-1 text-sm font-normal text-muted">(required)</span>
          </>
        ) : null}
      </label>
      {hint ? (
        <p id={`${name}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children ? (
        <select {...common}>{children}</select>
      ) : multiline ? (
        <textarea {...common} rows={6} />
      ) : (
        <input {...common} type={type} />
      )}
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-heading">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Booking request form — the fallback when the booking calendar is unavailable. */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, INITIAL);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
    if (state.status === "sent") track("enquiry_sent", { source: "contact-form" });
  }, [state]);

  const errorList = state.status === "invalid" ? (Object.entries(state.errors) as [EnquiryField, string][]) : [];

  return (
    <form action={formAction} noValidate className="space-y-8">
      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="rounded-brand outline-none focus-visible:outline-3">
        {state.status === "invalid" ? (
          <div className="rounded-brand border-2 border-heading p-5">
            <p className="font-semibold text-heading">{FORM_STATUS.invalid}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {errorList.map(([field, message]) => (
                <li key={field}>
                  <a href={`#${field}`} className="text-link underline underline-offset-4">
                    {FORM_FIELDS[field].label}: {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {state.status === "not_configured" ? (
          <div className="rounded-brand border border-line bg-alt p-5">
            <p>{FORM_STATUS.notConfigured}</p>
            <a
              href={state.mailto}
              className="bo-btn bo-btn-primary mt-4 inline-flex min-h-12 items-center justify-center rounded-brand bg-btn px-6 font-semibold text-btn-ink"
            >
              {FORM_STATUS.notConfiguredButton}
            </a>
            <p className="mt-3 text-sm text-muted">Or write to {CONTACT.email} directly.</p>
          </div>
        ) : null}
        {state.status === "sent" ? (
          <p className="rounded-brand border border-line bg-alt p-5 font-semibold text-heading">{FORM_STATUS.sent}</p>
        ) : null}
        {state.status === "rate_limited" || state.status === "error" ? (
          <p className="rounded-brand border-2 border-heading p-5">
            {state.status === "rate_limited" ? FORM_STATUS.rateLimited : FORM_STATUS.error}{" "}
            <a
              href={state.status === "error" && state.mailto ? state.mailto : `mailto:${CONTACT.email}`}
              className="font-semibold text-link underline underline-offset-4"
            >
              {CONTACT.email}
            </a>
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" state={state} autoComplete="name" />
        <Field name="email" state={state} type="email" autoComplete="email" />
        <Field name="phone" state={state} type="tel" autoComplete="tel" />
        <Field name="business" state={state} autoComplete="organization" />
        <Field name="industry" state={state} />
        <Field name="country" state={state} autoComplete="country-name" />
        <Field name="teamSize" state={state}>
          <option value="">Choose…</option>
          {TEAM_SIZES.map((s) => (
            <option key={s} value={s}>
              {s === "1" ? "Just me" : `${s} people`}
            </option>
          ))}
        </Field>
        <Field name="budget" state={state} />
        <Field name="goal" state={state} multiline />
        <Field name="message" state={state} multiline />
        <Field name="callTime" state={state} />
      </div>

      {/* Spam protection: hidden from people, left empty by them; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="started" />

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? FORM_STATUS.sending : FORM_STATUS.submit}
      </Button>
    </form>
  );
}
