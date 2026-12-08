"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { FieldError, Label } from "@/components/ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { siteConfig } from "@/content/site";
import {
  type ContactFormData,
  contactFormSchema,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/schema/contact";
import { cn } from "@/lib/utils";

export interface ContactFormProps {
  className?: string;
  onSuccess?: () => void;
  defaultValues?: Partial<ContactFormData>;
}

export function ContactForm({
  className,
  onSuccess,
  defaultValues,
}: ContactFormProps) {
  const [submissionState, setSubmissionState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const statusMessageRef = useRef<HTMLDivElement>(null);
  const errorMessageRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      services: [],
      timeline: undefined,
      message: "",
      botField: "",
      turnstileToken: "mock-valid-turnstile-token",
      ...defaultValues,
    },
    mode: "onBlur",
  });

  const selectedServices = watch("services") || [];

  // Manage accessibility focus when status changes
  useEffect(() => {
    if (submissionState.status === "success" && statusMessageRef.current) {
      statusMessageRef.current.focus();
    } else if (submissionState.status === "error" && errorMessageRef.current) {
      errorMessageRef.current.focus();
    }
  }, [submissionState.status]);

  const toggleService = (serviceId: string) => {
    const current = new Set(selectedServices);
    if (current.has(serviceId)) {
      current.delete(serviceId);
    } else {
      current.add(serviceId);
    }
    setValue("services", Array.from(current), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        setSubmissionState({
          status: "success",
          message:
            result.message ||
            "Thank you! Your inquiry has been received. Our engineering leadership will respond within 24 business hours.",
        });
        reset();
        onSuccess?.();
      } else {
        setSubmissionState({
          status: "error",
          message:
            result.error ||
            `We were unable to process your inquiry. Please try again or reach us directly at ${siteConfig.contactEmail}.`,
        });
      }
    } catch {
      setSubmissionState({
        status: "error",
        message:
          "Network connection error. Please check your connection or book a call directly.",
      });
    }
  };

  return (
    <Card
      variant="paper"
      className={cn(
        "border-ink bg-paper shadow-hard-lg relative border-[2.5px] p-5 sm:p-8",
        className
      )}
    >
      <CardContent className="p-0">
        {/* Success Announcement Banner */}
        {submissionState.status === "success" && (
          <div
            ref={statusMessageRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            data-testid="contact-success-message"
            className="border-ink bg-mint shadow-hard-sm focus:ring-ink mb-8 rounded-lg border-[2.5px] p-6 focus:ring-2 focus:outline-none"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="text-ink h-6 w-6 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-ink text-lg font-bold">
                  Inquiry Dispatched Successfully!
                </h3>
                <p className="font-body text-ink/90 mt-1 text-sm font-medium">
                  {submissionState.message}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setSubmissionState({ status: "idle" })}
                  >
                    Submit Another Inquiry
                  </Button>
                  <a
                    href="#discovery-calendar"
                    className="border-ink bg-sun text-ink shadow-hard-xs inline-flex items-center justify-center rounded-md border-[2.5px] px-3.5 py-1.5 font-mono text-xs font-bold transition-transform hover:translate-x-[1px] hover:translate-y-[1px]"
                  >
                    Schedule a Call Right Now &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Error Alert Banner */}
        {submissionState.status === "error" && (
          <div
            ref={errorMessageRef}
            tabIndex={-1}
            role="alert"
            data-testid="contact-error-banner"
            className="border-ink bg-blush shadow-hard-sm focus:ring-ink mb-8 rounded-lg border-[2.5px] p-5 focus:ring-2 focus:outline-none"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="text-red h-6 w-6 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-ink text-base font-bold">
                  Inquiry Could Not Be Sent
                </h3>
                <p className="font-body text-ink/90 mt-1 text-sm">
                  {submissionState.message}
                </p>
              </div>
            </div>
          </div>
        )}

        {submissionState.status !== "success" && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            data-testid="contact-form"
            className="flex flex-col gap-6"
          >
            {/* Honeypot field (hidden from sight and screen readers) */}
            <div className="sr-only" aria-hidden="true" tabIndex={-1}>
              <label htmlFor="botField">Leave this field blank</label>
              <input
                id="botField"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                {...register("botField")}
              />
            </div>

            {/* Hidden Turnstile Token */}
            <input type="hidden" {...register("turnstileToken")} />

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="name" required>
                  Your Name
                </Label>
                <div className="mt-2">
                  <Input
                    id="name"
                    placeholder="Jane Doe"
                    error={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                  />
                  <FieldError id="name-error">
                    {errors.name?.message}
                  </FieldError>
                </div>
              </div>

              <div>
                <Label htmlFor="email" required>
                  Work Email
                </Label>
                <div className="mt-2">
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    error={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                  />
                  <FieldError id="email-error">
                    {errors.email?.message}
                  </FieldError>
                </div>
              </div>
            </div>

            {/* Company & Timeline Row */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="company" required>
                  Company / Organization
                </Label>
                <div className="mt-2">
                  <Input
                    id="company"
                    placeholder="Acme Corp"
                    error={!!errors.company}
                    aria-describedby={
                      errors.company ? "company-error" : undefined
                    }
                    {...register("company")}
                  />
                  <FieldError id="company-error">
                    {errors.company?.message}
                  </FieldError>
                </div>
              </div>

              <div>
                <Label htmlFor="timeline" required>
                  Estimated Timeline
                </Label>
                <div className="mt-2">
                  <Controller
                    name="timeline"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="timeline"
                          error={!!errors.timeline}
                          aria-describedby={
                            errors.timeline ? "timeline-error" : undefined
                          }
                        >
                          <SelectValue placeholder="Select target delivery timeframe" />
                        </SelectTrigger>
                        <SelectContent>
                          {TIMELINE_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError id="timeline-error">
                    {errors.timeline?.message}
                  </FieldError>
                </div>
              </div>
            </div>

            {/* Services of Interest (Multi-Select) */}
            <fieldset className="m-0 min-w-0 border-0 p-0">
              <legend className="text-ink flex items-center gap-1 font-mono text-xs font-bold tracking-wider uppercase select-none">
                Services of Interest
                <span className="text-red font-black" aria-hidden="true">
                  *
                </span>
              </legend>
              <p className="text-ink/70 font-body mt-1 text-xs">
                Select one or more practice areas you need help with.
              </p>

              <div
                className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                role="group"
                aria-describedby={
                  errors.services ? "services-error" : undefined
                }
              >
                {SERVICE_OPTIONS.map((svc) => {
                  const isChecked = selectedServices.includes(svc.id);
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleService(svc.id)}
                      className={cn(
                        "border-ink flex items-center justify-between rounded-md border-[2.5px] p-3 text-left text-sm font-semibold transition-all",
                        isChecked
                          ? "bg-sun text-ink shadow-hard-xs translate-x-[1px] translate-y-[1px]"
                          : "text-ink/80 hover:bg-paper bg-white"
                      )}
                    >
                      <span>{svc.label}</span>
                      <span
                        className={cn(
                          "border-ink flex h-5 w-5 items-center justify-center rounded border-[2px] text-xs font-bold",
                          isChecked ? "bg-ink text-paper" : "bg-white"
                        )}
                        aria-hidden="true"
                      >
                        {isChecked ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
              <FieldError id="services-error">
                {errors.services?.message}
              </FieldError>
            </fieldset>

            {/* Project Requirements Message */}
            <div>
              <Label htmlFor="message" required>
                Project Requirements
              </Label>
              <div className="mt-2">
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Provide context regarding your technical challenges, requirements, integrations, or deadlines..."
                  error={!!errors.message}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  {...register("message")}
                />
                <FieldError id="message-error">
                  {errors.message?.message}
                </FieldError>
              </div>
            </div>

            {/* Submission Button (Double submit protected) */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={
                  isSubmitting || submissionState.status === "submitting"
                }
                className="w-full gap-2 px-4 text-sm sm:w-auto sm:px-7 sm:text-base"
                data-testid="contact-submit-button"
              >
                {isSubmitting || submissionState.status === "submitting" ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin stroke-[2.5]"
                      aria-hidden="true"
                    />
                    <span>Transmitting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send
                      className="h-4 w-4 max-[359px]:hidden"
                      aria-hidden="true"
                    />
                    <span>Send Project Inquiry</span>
                  </>
                )}
              </Button>
              <p className="text-ink/70 mt-3 font-mono text-xs">
                Strict privacy guarantee: zero spam, NDA covered upon request.
              </p>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
