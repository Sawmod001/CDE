"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Contact form (build prompt §4): name, email, message, topic — validated
// with Zod, submitted to /api/enquiry (Turnstile spam protection and a
// confirmation email are handled server-side; both activate when their
// environment keys exist — TODO(tech)).

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  topic: z.enum(["general", "smes", "institutional", "capital", "booking"], {
    message: "Please choose a topic",
  }),
  message: z.string().min(10, "Please tell us a little more (10 characters minimum)"),
});

type FormValues = z.infer<typeof schema>;

const TOPICS: { value: FormValues["topic"]; label: string }[] = [
  { value: "general", label: "General enquiry" },
  { value: "smes", label: "SMEs" },
  { value: "institutional", label: "Institutional" },
  { value: "capital", label: "Capital" },
  { value: "booking", label: "Book a consultation" },
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <p className="label">Message sent</p>
        <p className="text-lead">
          Thank you — your enquiry is with us. We will reply to the address
          you gave us.
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" className="field-error" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="field-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="topic">Topic</label>
        <select
          id="topic"
          aria-invalid={!!errors.topic}
          aria-describedby={errors.topic ? "topic-error" : undefined}
          {...register("topic")}
        >
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p id="topic-error" className="field-error" role="alert">
            {errors.topic.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={6}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="field-error" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="field-error" role="alert">
          Something went wrong sending your message. Please try again, or email
          us directly.
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <p className="flag">
        TODO(tech): enable Cloudflare Turnstile and Resend confirmation email
        once keys are configured (env)
      </p>
    </form>
  );
}
