"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schemaByFormType, FormType } from "@/lib/validations";
import { EXTRA_FIELDS, FORM_TITLES } from "./formFieldConfig";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export function LeadForm({ formType, compact = false }: { formType: FormType; compact?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const isCareer = formType === ("career" as FormType);
  const schema = schemaByFormType[formType];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({ resolver: zodResolver(schema) });

  const extraFields = EXTRA_FIELDS[formType] || [];

  async function onSubmit(values: any) {
    setSubmitting(true);
    setServerError(null);
    try {
      const payload = {
        ...values,
        formType,
        sourcePage: pathname,
        utmSource: searchParams.get("utm_source") || undefined,
        utmMedium: searchParams.get("utm_medium") || undefined,
        utmCampaign: searchParams.get("utm_campaign") || undefined,
      };

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Submission failed");

      router.push(`/thank-you/${formType}`);
    } catch (err) {
      setServerError("Something went wrong submitting the form. Please try again or WhatsApp us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {!compact && (
        <h3 className="font-serif text-2xl text-charcoal">{FORM_TITLES[formType] || "Enquiry"}</h3>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">Full name</label>
          <Input {...register("name")} placeholder="Your full name" error={errors.name?.message as string} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{String(errors.name.message)}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">Phone</label>
          <Input {...register("phone")} placeholder="+971 5X XXX XXXX" error={errors.phone?.message as string} />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{String(errors.phone.message)}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">WhatsApp number (if different)</label>
          <Input {...register("whatsapp")} placeholder="Optional" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">Email</label>
          <Input type="email" {...register("email")} placeholder="you@email.com" error={errors.email?.message as string} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{String(errors.email.message)}</p>}
        </div>
      </div>

      {isCareer && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">Role applying for</label>
            <Select {...register("roleAppliedFor")}>
              <option value="">Select a role</option>
              <option>Secondary Sales Advisor</option>
              <option>Off-Plan Sales Advisor</option>
              <option>Luxury Property Advisor</option>
              <option>Leasing Consultant</option>
              <option>Property Manager</option>
              <option>Marketing Executive</option>
              <option>Operations Coordinator</option>
              <option>Fit-Out Project Manager</option>
            </Select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">Years of experience</label>
            <Input {...register("yearsExperience")} placeholder="e.g. 4" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">Current company</label>
            <Input {...register("currentCompany")} placeholder="Optional" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">RERA certified?</label>
            <Select {...register("reraCertified")}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-charcoal">Why AM Living Group?</label>
            <Textarea {...register("whyAmLiving")} placeholder="Tell us briefly why you'd like to join" rows={3} />
          </div>
        </div>
      )}

      {!isCareer &&
        extraFields.map((field) => (
          <div key={field.name}>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">{field.label}</label>
            {field.type === "select" ? (
              <Select {...register(field.name)}>
                <option value="">Select</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            ) : field.type === "textarea" ? (
              <Textarea {...register(field.name)} placeholder={field.placeholder} rows={3} />
            ) : (
              <Input {...register(field.name)} placeholder={field.placeholder} />
            )}
          </div>
        ))}

      <div>
        <label className="mb-1.5 block text-sm font-medium text-charcoal">Message {isCareer ? "" : "(optional)"}</label>
        <Textarea {...register("message")} placeholder="Anything else we should know?" rows={3} />
      </div>

      {!isCareer && (
        <label className="flex items-start gap-3 text-sm text-charcoal/80">
          <Checkbox {...register("whatsappConsent")} className="mt-0.5" />
          <span>
            I agree to be contacted by AM Living Group by phone, email and WhatsApp about this
            enquiry.
          </span>
        </label>
      )}
      {errors.whatsappConsent && (
        <p className="text-xs text-red-500">{String(errors.whatsappConsent.message)}</p>
      )}

      {serverError && <p className="text-sm text-red-500">{serverError}</p>}

      <Button type="submit" variant="bronze" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Submitting…" : "Submit"}
      </Button>

      <p className="text-xs text-charcoal/50">
        This form is protected against spam. Your information is handled in line with our{" "}
        <a href="/privacy-policy" className="underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
