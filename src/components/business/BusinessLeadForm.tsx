"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import {
  businessTypes,
  countryCodes,
  getCountryName,
  type BusinessPageContent,
} from "@/lib/i18n/business";
import { getLocalizedPath } from "@/lib/routes";
import { trackBusinessEvent } from "@/components/business/BusinessAnalytics";

export default function BusinessLeadForm({
  locale,
  content,
  sourcePage,
}: {
  locale: Locale;
  content: BusinessPageContent["form"];
  sourcePage: string;
}) {
  const formId = useId();
  const started = useRef(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "duplicate">(
    "idle",
  );

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackBusinessEvent("business_form_start");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("loading");
    try {
      const response = await fetch("/api/business-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: data.get("companyName"),
          contactName: data.get("contactName"),
          email: data.get("email"),
          companyCountry: data.get("companyCountry"),
          businessType: data.get("businessType"),
          estimatedVehicleCount: Number(data.get("estimatedVehicleCount")),
          additionalRequirements: data.get("additionalRequirements"),
          consent: data.get("consent") === "on",
          locale,
          sourcePage,
          website: data.get("website"),
        }),
      });

      if (response.status === 409) {
        setStatus("duplicate");
        trackBusinessEvent("business_form_submit_error", { reason: "duplicate" });
        return;
      }

      if (!response.ok) throw new Error("Failed");
      setStatus("success");
      form.reset();
      trackBusinessEvent("business_form_submit_success");
    } catch {
      setStatus("error");
      trackBusinessEvent("business_form_submit_error", { reason: "request_failed" });
    }
  }

  if (status === "success") {
    return (
      <div className="notice-box">
        <p className="font-semibold text-ink">{content.successTitle}</p>
        {content.successBody.map((paragraph) => (
          <p key={paragraph} className="mt-2">
            {paragraph}
          </p>
        ))}
      </div>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit} onFocus={markStarted} className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={content.companyName} htmlFor={`${formId}-company`}>
          <input
            id={`${formId}-company`}
            name="companyName"
            type="text"
            required
            maxLength={160}
            autoComplete="organization"
            placeholder={content.companyNamePlaceholder}
          />
        </Field>
        <Field label={content.contactName} htmlFor={`${formId}-contact`}>
          <input
            id={`${formId}-contact`}
            name="contactName"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder={content.contactNamePlaceholder}
          />
        </Field>
        <Field label={content.email} htmlFor={`${formId}-email`}>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder={content.emailPlaceholder}
          />
        </Field>
        <Field label={content.companyCountry} htmlFor={`${formId}-country`}>
          <select id={`${formId}-country`} name="companyCountry" required defaultValue="">
            <option value="" disabled>
              {content.companyCountryPlaceholder}
            </option>
            {countryCodes.map((code) => (
              <option key={code} value={code}>
                {getCountryName(code, locale)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={content.businessType} htmlFor={`${formId}-type`}>
          <select id={`${formId}-type`} name="businessType" required defaultValue="">
            <option value="" disabled>
              {content.businessTypePlaceholder}
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {content.businessTypeOptions[type]}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label={content.vehicleCount}
          htmlFor={`${formId}-count`}
          hint={content.vehicleCountHint}
        >
          <input
            id={`${formId}-count`}
            name="estimatedVehicleCount"
            type="number"
            required
            min={1}
            max={1000000}
            step={1}
            inputMode="numeric"
            placeholder={content.vehicleCountPlaceholder}
          />
        </Field>
      </div>

      <Field label={content.additional} htmlFor={`${formId}-additional`}>
        <textarea
          id={`${formId}-additional`}
          name="additionalRequirements"
          rows={4}
          maxLength={2000}
          placeholder={content.additionalPlaceholder}
        />
      </Field>

      <label className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-2.5 gap-y-1 text-xs leading-relaxed text-text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4 shrink-0"
        />
        <span className="min-w-0 break-words [overflow-wrap:anywhere]">
          {content.consent}{" "}
          <Link href={getLocalizedPath(locale, "privacy")} className="text-link">
            {content.privacyLink}
          </Link>
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? content.submitting : content.submit}
      </button>
      <p className="text-xs text-text-muted">{content.footerNote}</p>
      {status === "error" ? <p className="text-sm text-signal">{content.error}</p> : null}
      {status === "duplicate" ? (
        <p className="text-sm text-signal">{content.duplicate}</p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {hint ? <span className="ml-2 font-normal text-text-muted">{hint}</span> : null}
      </label>
      {children}
    </div>
  );
}
