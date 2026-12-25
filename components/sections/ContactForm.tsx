"use client";

import { CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { form as copy } from "@/data/ui";

// Netlify registers the form from this static file at deploy time.
const ENDPOINT = "/__forms.html";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const value = (field: Field) => String(data.get(field) ?? "").trim();
  const errors: Errors = {};
  if (!value("name")) errors.name = copy.errors.name;
  if (!EMAIL_PATTERN.test(value("email"))) errors.email = copy.errors.email;
  if (!value("message")) errors.message = copy.errors.message;
  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const element = e.currentTarget;
    const data = new FormData(element);

    const found = validate(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus("idle");
      (element.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    setStatus("sending");
    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => body.append(key, String(value)));
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex min-h-80 flex-col items-start justify-center gap-4">
        <CircleCheck className="size-10 text-accent" strokeWidth={1.5} aria-hidden />
        <h3 ref={successRef} tabIndex={-1} className="text-3xl outline-none">
          {copy.successTitle}
        </h3>
        <p className="text-muted">{copy.successBody}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-2">
          {copy.again}
        </button>
      </div>
    );
  }

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    className: "field",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onChange: () => {
      if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    },
  });

  const wrap = (field: Field, control: React.ReactNode) => (
    <div>
      <label htmlFor={`contact-${field}`} className="mb-2 block font-medium">
        {copy[field]}
      </label>
      {control}
      {errors[field] && (
        <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">
          {errors[field]}
        </p>
      )}
    </div>
  );

  return (
    <form name="contact" method="POST" action={ENDPOINT} noValidate onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          {copy.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {wrap("name", <input type="text" autoComplete="name" {...fieldProps("name")} />)}
        {wrap("email", <input type="email" autoComplete="email" {...fieldProps("email")} />)}
        <div className="sm:col-span-2">
          {wrap("message", <textarea rows={6} {...fieldProps("message")} />)}
        </div>
      </div>
      <div className="mt-6">
        <Magnetic>
          <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary">
            {status === "sending" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            {status === "sending" ? copy.sending : copy.submit}
          </button>
        </Magnetic>
      </div>
      <div role="alert">
        {status === "failed" && (
          <p className="mt-5 text-danger">
            {copy.failed}{" "}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
