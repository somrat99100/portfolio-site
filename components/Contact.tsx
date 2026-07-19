"use client";

import { useState, FormEvent } from "react";
import { Mail, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { profile, serviceOptions, budgetRanges } from "@/lib/data";

interface FormState {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  service: "",
  budget: "",
  message: ""
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.service) next.service = "Select a service.";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    // Wire this up to your form endpoint (e.g. Formspree, Resend, or an API route).
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("sent");
    setForm(initialState);
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionReveal>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Let's talk about your project
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Share a few details and I'll reply within a day with next steps, or a quick question
            if anything needs clarifying first.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                <Mail size={16} />
              </span>
              {profile.email}
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                <MapPin size={16} />
              </span>
              {profile.location}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <form onSubmit={handleSubmit} noValidate className="glass rounded-3xl p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/80">
                  Name
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-emerald"
                  placeholder="Jane Cooper"
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/80">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-emerald"
                  placeholder="jane@company.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="service" className="mb-2 block text-sm font-medium text-white/80">
                  Service Required
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-emerald"
                >
                  <option value="" className="bg-secondary">
                    Select a service
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="bg-secondary">
                      {s}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="mt-1 text-xs text-red-400">{errors.service}</p>}
              </div>

              <div>
                <label htmlFor="budget" className="mb-2 block text-sm font-medium text-white/80">
                  Budget
                </label>
                <select
                  id="budget"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-emerald"
                >
                  <option value="" className="bg-secondary">
                    Select a range
                  </option>
                  {budgetRanges.map((b) => (
                    <option key={b} value={b} className="bg-secondary">
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/80">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-emerald"
                  placeholder="Tell me a bit about your project and timeline..."
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-shimmer mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 font-semibold text-primary transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" && <Loader2 size={16} className="animate-spin" />}
              {status === "sent" && <CheckCircle2 size={16} />}
              {status === "idle" && <Send size={16} />}
              {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent" : "Send Message"}
            </button>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}
