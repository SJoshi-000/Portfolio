"use client"

import { useState, type FormEvent } from "react"
import { Check, Loader2 } from "lucide-react"

type FormState = {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "YOUR_SERVICE_ID"
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "YOUR_TEMPLATE_ID"
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "YOUR_PUBLIC_KEY"

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {}

  if (!form.name.trim()) {
    errors.name = "Name is required."
  } else if (form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters."
  }

  if (!form.email.trim()) {
    errors.email = "Email is required."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address."
  }

  if (!form.message.trim()) {
    errors.message = "Message is required."
  } else if (form.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters."
  }

  return errors
}

function isEmailJsConfigured() {
  return (
    EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
    EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID" &&
    EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
  )
}

async function sendViaEmailJs(form: FormState) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: {
        from_name: form.name.trim(),
        from_email: form.email.trim(),
        message: form.message.trim(),
        to_name: "Shaurya Joshi",
      },
    }),
  })

  if (!response.ok) {
    throw new Error("Unable to send message. Please try again.")
  }
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle")
  const [statusMessage, setStatusMessage] = useState("")

  function handleFieldChange(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (status === "error") {
      setStatus("idle")
      setStatusMessage("")
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus("error")
      setStatusMessage("Please fix the highlighted fields.")
      return
    }

    setErrors({})
    setStatus("submitting")
    setStatusMessage("")

    if (!isEmailJsConfigured()) {
      setStatus("error")
      setStatusMessage(
        "EmailJS is not configured yet. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to your environment.",
      )
      return
    }

    try {
      await sendViaEmailJs(form)
      setStatus("success")
      setStatusMessage("Message sent successfully. I will get back to you soon.")
      setForm({ name: "", email: "", message: "" })
    } catch {
      setStatus("error")
      setStatusMessage("Something went wrong while sending your message. Please try again.")
    }
  }

  const fieldClass =
    "w-full rounded-xl border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-300 focus:border-[#4a4a4a]"

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col p-8 md:p-10"
    >
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">CONTACT</h2>
      <div className="mt-6 flex flex-1 flex-col gap-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs text-muted-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldClass} ${errors.name ? "border-destructive" : "border-border"}`}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${fieldClass} ${errors.email ? "border-destructive" : "border-border"}`}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col">
          <label htmlFor="message" className="mb-1.5 block text-xs text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={(event) => handleFieldChange("message", event.target.value)}
            placeholder="Tell me more about your project..."
            rows={4}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${fieldClass} min-h-24 flex-1 resize-none ${errors.message ? "border-destructive" : "border-border"}`}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-xs text-destructive">
              {errors.message}
            </p>
          ) : null}
        </div>

        {statusMessage ? (
          <p
            role="status"
            className={`text-xs leading-relaxed ${
              status === "success" ? "text-success" : "text-destructive"
            }`}
          >
            {statusMessage}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : status === "success" ? (
            <>
              <Check className="h-4 w-4" />
              Sent
            </>
          ) : (
            "Submit"
          )}
        </button>
      </div>
    </form>
  )
}
