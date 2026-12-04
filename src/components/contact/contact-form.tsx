"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import { FORM_FIELDS, FORM_STATUS, TEAM_SIZES } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { track } from "@/lib/analytics";
import type { EnquiryField } from "@/lib/contact-schema";

/*
 * Built from the founders' "contact - component.md" (shadcn form layout 01) and
 * kept to its look: neutral colours, small labels with a red asterisk on
 * required fields, a six-column grid, a divider, and the buttons on the right.
 * Colours come from the .bo-form tokens in globals.css (light and dark). The
 * input border is a little darker than shadcn's default so fields stay visible
 * (WCAG 3:1 for control edges).
 */

const INITIAL: EnquiryState = { status: "idle" };

const control =
  "mt-2 flex w-full min-w-0 rounded-md border border-[var(--f-input)] bg-[var(--f-field)] px-3 py-1 text-base text-[var(--f-fg)] shadow-xs transition-[color,box-shadow] outline-none placeholder:text-[var(--f-mfg)] focus-visible:border-[var(--f-ring)] focus-visible:ring-[3px] focus-visible:ring-[var(--f-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--f-destructive)] aria-invalid:ring-[var(--f-destructive)]/20 md:text-sm";

/** Grid span per field, as in the original layout (pairs, a row of three, full width). */
const SPAN: Record<EnquiryField, string> = {
  name: "col-span-full sm:col-span-3",
  email: "col-span-full sm:col-span-3",
  phone: "col-span-full sm:col-span-3",
  business: "col-span-full sm:col-span-3",
  industry: "col-span-full sm:col-span-2",
  country: "col-span-full sm:col-span-2",
  teamSize: "col-span-full sm:col-span-2",
  budget: "col-span-full sm:col-span-3",
  callTime: "col-span-full sm:col-span-3",
  goal: "col-span-full",
  message: "col-span-full",
};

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
  };

  return (
    <div className={SPAN[name]}>
      <label htmlFor={name} className="flex items-center gap-1 text-sm leading-none font-medium text-[var(--f-fg)] select-none">
        {meta.label}
        {required ? (
          <>
            <span aria-hidden="true" className="text-[var(--f-required)]">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {children ? (
        <select {...common} className={`${control} h-9 focus:border-[var(--f-ring)] focus:ring-[3px] focus:ring-[var(--f-ring)]`}>
          {children}
        </select>
      ) : multiline ? (
        <textarea {...common} rows={4} placeholder={meta.label} className={`${control} min-h-24 py-2`} />
      ) : (
        <input {...common} type={type} placeholder={meta.label} className={`${control} h-9`} />
      )}
      {hint ? (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-[var(--f-mfg)]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-[var(--f-destructive)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const button =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--f-ring)] disabled:pointer-events-none disabled:opacity-50";

/** Booking request form, for visitors who'd rather send details than pick a time. */
export function ContactForm({ title, intro }: { title: string; intro: string }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, INITIAL);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
    if (state.status === "sent") track("enquiry_sent", { cta_location: "contact-form" });
  }, [state]);

  const errorList = state.status === "invalid" ? (Object.entries(state.errors) as [EnquiryField, string][]) : [];

  return (
    <div className="bo-form flex items-center justify-center rounded-xl bg-[var(--f-bg)] px-4 py-10 sm:p-10">
      <div className="w-full sm:mx-auto sm:max-w-2xl">
        <h2 id="form-title" className="text-2xl font-semibold text-[var(--f-fg)]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[var(--f-mfg)]">{intro}</p>

        <form action={formAction} noValidate className="mt-8">
          <div ref={statusRef} tabIndex={-1} aria-live="polite" className="rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--f-ring)]">
            {state.status === "invalid" ? (
              <div className="mb-6 rounded-md border border-[var(--f-destructive)] p-4 text-sm">
                <p className="font-medium text-[var(--f-destructive)]">{FORM_STATUS.invalid}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--f-fg)]">
                  {errorList.map(([field, message]) => (
                    <li key={field}>
                      <a href={`#${field}`} className="underline underline-offset-4">
                        {FORM_FIELDS[field].label}: {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {state.status === "not_configured" ? (
              <div className="mb-6 rounded-md border border-[var(--f-border)] bg-[var(--f-muted)] p-4 text-sm text-[var(--f-fg)]">
                <p>{FORM_STATUS.notConfigured}</p>
                <a href={state.mailto} className={`${button} mt-4 bg-[var(--f-primary)] text-[var(--f-primary-fg)] shadow-xs hover:bg-[var(--f-primary)]/90`}>
                  {FORM_STATUS.notConfiguredButton}
                </a>
                <p className="mt-3 text-[var(--f-mfg)]">Or write to {CONTACT.email} directly.</p>
              </div>
            ) : null}
            {state.status === "sent" ? (
              <p className="mb-6 rounded-md border border-[var(--f-border)] bg-[var(--f-muted)] p-4 text-sm font-medium text-[var(--f-fg)]">
                {FORM_STATUS.sent}
              </p>
            ) : null}
            {state.status === "rate_limited" || state.status === "error" ? (
              <p className="mb-6 rounded-md border border-[var(--f-destructive)] p-4 text-sm text-[var(--f-fg)]">
                {state.status === "rate_limited" ? FORM_STATUS.rateLimited : FORM_STATUS.error}{" "}
                <a
                  href={state.status === "error" && state.mailto ? state.mailto : `mailto:${CONTACT.email}`}
                  className="font-medium underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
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
            <Field name="callTime" state={state} />
            <Field name="goal" state={state} multiline />
            <Field name="message" state={state} multiline />
          </div>

          {/* Spam protection: hidden from people, left empty by them; bots tend to fill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <input ref={startedRef} type="hidden" name="started" />

          <div role="none" className="my-6 h-px w-full shrink-0 bg-[var(--f-border)]" />
          <div className="flex items-center justify-end gap-4">
            <button
              type="reset"
              className={`${button} border border-[var(--f-input)] bg-[var(--f-bg)] text-[var(--f-fg)] shadow-xs hover:bg-[var(--f-muted)]`}
            >
              {FORM_STATUS.reset}
            </button>
            <button
              type="submit"
              disabled={pending}
              className={`${button} bg-[var(--f-primary)] text-[var(--f-primary-fg)] shadow-xs hover:bg-[var(--f-primary)]/90`}
            >
              {pending ? FORM_STATUS.sending : FORM_STATUS.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
