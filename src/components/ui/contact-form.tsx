"use client";

import { useState } from "react";

import { contactPayloadSchema, type ContactPayload } from "@/types/site";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { toast } from "sonner";

type ContactFormProps = {
  title: string;
  subtitle: string;
};

export function ContactForm({ title, subtitle }: ContactFormProps) {
  const [form, setForm] = useState<ContactPayload>({
    name: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const onChange = (key: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactPayloadSchema.safeParse(form);

    if (!parsed.success) {
      setStatusMessage("Please check your input fields.");
      toast.error("Please check your input fields.");
      return;
    }

    setSubmitting(true);
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as { ok: boolean; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Failed to submit.");
      }

      setForm({ name: "", email: "", message: "" });
      setStatusMessage("Thank you! Your submission has been received.");
      toast.success("Message sent.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error";
      setStatusMessage(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="Contact" className="bg-muted/70 py-16">
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 text-muted-foreground">{subtitle}</p>
        </div>

        <form onSubmit={onSubmit} className="mx-auto mt-8 grid max-w-2xl gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              value={form.name}
              onChange={(event) => onChange("name", event.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
            />
            <Input
              type="email"
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
            />
          </div>

          <Textarea
            value={form.message}
            onChange={(event) => onChange("message", event.target.value)}
            placeholder="Enter your message"
            rows={6}
          />

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{statusMessage}</p>
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? "Sending..." : "Submit"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
