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
      setStatusMessage("입력 내용을 다시 확인해주세요.");
      toast.error("입력 내용을 다시 확인해주세요.");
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
        throw new Error(data.error ?? "문의 전송에 실패했습니다.");
      }

      setForm({ name: "", email: "", message: "" });
      setStatusMessage("문의가 정상적으로 접수되었습니다.");
      toast.success("메시지가 전송되었습니다.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "예상치 못한 오류가 발생했습니다.";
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
          <p className="mt-3 whitespace-pre-line text-muted-foreground">{subtitle}</p>
        </div>

        <form onSubmit={onSubmit} className="mx-auto mt-8 grid max-w-2xl gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              value={form.name}
              onChange={(event) => onChange("name", event.target.value)}
              placeholder="이름을 입력해주세요"
              autoComplete="name"
            />
            <Input
              type="email"
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="이메일을 입력해주세요"
              autoComplete="email"
            />
          </div>

          <Textarea
            value={form.message}
            onChange={(event) => onChange("message", event.target.value)}
            placeholder="메시지를 입력해주세요"
            rows={6}
          />

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">{statusMessage}</p>
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? "보내는 중..." : "보내기"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
