"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { contactFields } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";

type Status = "idle" | "submitting" | "success" | "error";

interface ApiResponse {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export function ContactForm() {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string") payload[key] = value;
    }

    setStatus("submitting");
    setMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (response.ok && result.ok) {
        setStatus("success");
        setMessage(result.message ?? "Thanks! Your message has been sent.");
        formRef.current?.reset();
        return;
      }

      setStatus("error");
      setErrors(result.errors ?? {});
      setMessage(result.message ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {contactFields.map((field) => {
        const inputId = `${formId}-${field.name}`;
        const errorId = `${inputId}-error`;
        const error = errors[field.name];
        const shared = {
          id: inputId,
          name: field.name,
          required: field.required,
          maxLength: field.maxLength,
          minLength: field.minLength,
          autoComplete: field.autoComplete,
          placeholder: field.placeholder,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        } as const;

        return (
          <div key={field.name}>
            <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
              {field.label}
              {field.required ? (
                <span aria-hidden="true" className="text-primary">
                  {" "}
                  *
                </span>
              ) : null}
            </label>
            {field.type === "textarea" ? (
              <textarea
                {...shared}
                rows={6}
                className={cn("textarea w-full", error && "textarea-error")}
              />
            ) : (
              <input
                {...shared}
                type={field.type}
                className={cn("input w-full", error && "input-error")}
              />
            )}
            {error ? (
              <p id={errorId} className="mt-1.5 text-sm text-error">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      {/* Honeypot for bots. Hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <span className="loading loading-spinner loading-sm" aria-hidden="true" />
              Sending...
            </>
          ) : (
            "Send message"
          )}
        </button>

        <div role="status" aria-live="polite" className="text-sm">
          {status === "success" ? <p className="text-success">{message}</p> : null}
        </div>
      </div>

      {status === "error" ? (
        <div role="alert" className="alert alert-error alert-soft text-sm">
          <span>
            {message}{" "}
            <a className="link" href={`mailto:${siteConfig.email}`}>
              Email me directly
            </a>
            .
          </span>
        </div>
      ) : null}
    </form>
  );
}
