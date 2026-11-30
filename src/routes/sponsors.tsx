/*
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { PageShell, Panel } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsor & partner — Tech Unfiltered by NaWe" },
      { name: "description", content: "Support early-stage technology education at the University of Buea. NaWe is seeking financial or in-kind support toward a 100,000 XAF budget." },
      { property: "og:title", content: "Sponsor Tech Unfiltered" },
      { property: "og:description", content: "Help NaWe give students a clearer next step in tech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sponsors,
});

const WHY = [
  ["Direct student impact", "The event is designed around the needs of students at the beginning of their technology journeys."],
  ["Practical learning", "Participants identify areas of interest, develop a personal direction map, and select actionable next steps."],
  ["Community development", "The program introduces students to NaWe as a platform for continued learning and peer connection."],
  ["Brand visibility", "Recognition through approved event materials, acknowledgements, and post-event communication."],
  ["Continued engagement", "The event is a starting point for future educational activities."],
];

const SUPPORT = [
  "Financial sponsorship toward the 100,000 XAF working budget",
  "Printing of the event banner, worksheets, or promotional materials",
  "T-shirt sponsorship",
  "Water and refreshments",
  "Venue or technical equipment support",
  "Promotional support through partner networks",
];

const BUDGET = [
  ["Roll-up banner production", 25000],
  ["Event T-shirts for core team and/or speakers", 25000],
  ["Printing worksheets, Direction Maps, registration and feedback forms", 12000],
  ["Water and light refreshments", 18000],
  ["Local transport and logistical support", 10000],
  ["Contingency for unexpected expenses", 10000],
] as const;

const KINDS = ["Financial sponsorship", "In-kind support", "Promotional partnership", "General question"];

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  organization: z.string().trim().max(120),
  kind: z.string().min(1, "Choose a topic"),
  message: z.string().trim().min(5, "Tell us a bit more").max(2000),
});

function Sponsors() {
  const [f, setF] = useState({ name: "", email: "", organization: "", kind: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof f, string>>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) {
      const errs: Partial<Record<keyof typeof f, string>> = {};
      r.error.issues.forEach((i) => { errs[i.path[0] as keyof typeof f] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setBusy(true);
    const { error } = await supabase.from("enquiries").insert({ ...r.data, organization: r.data.organization || null });
    setBusy(false);
    if (error) { toast.error("Something went wrong. Please try again."); return; }
    setSent(true);
  }

  return (
    <PageShell
      eyebrow="Sponsors & partners"
      title={<>Help students find a <span className="text-brand-gradient">clearer next step</span></>}
      intro="TECH UNFILTERED offers sponsors an opportunity to support early-stage technology education and student development within the University of Buea community."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {WHY.map(([t, d]) => (
          <Panel key={t}><h3 className="font-display font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></Panel>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Panel>
          <h2 className="font-display text-2xl font-semibold">Ways to support</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">{SUPPORT.map((s) => <li key={s}>— {s}</li>)}</ul>
          <p className="mt-4 text-sm text-muted-foreground">Sponsors may be acknowledged on the event banner, selected promotional materials, opening acknowledgements, and the post-event recap — agreed in advance.</p>
        </Panel>
        <Panel>
          <h2 className="font-display text-2xl font-semibold">Working budget</h2>
          <div className="mt-4 divide-y divide-border text-sm">
            {BUDGET.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2"><span className="text-muted-foreground">{k}</span><span className="whitespace-nowrap font-medium">{v.toLocaleString("en-US")} XAF</span></div>
            ))}
            <div className="flex justify-between py-3 font-display text-lg font-semibold"><span>Total</span><span className="text-brand-gradient">100,000 XAF</span></div>
          </div>
          <p className="text-xs text-muted-foreground">Planning estimates, not confirmed vendor quotations.</p>
        </Panel>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="font-display text-3xl font-bold">Get in touch</h2>
          <p className="mt-3 text-muted-foreground">NaWe welcomes discussions with organizations, businesses, and individuals who share an interest in technology education, youth development, and practical skills development.</p>
        </div>
        <Panel>
          {sent ? (
            <div className="py-8 text-center">
              <h3 className="font-display text-2xl font-semibold">Thank you!</h3>
              <p className="mt-2 text-muted-foreground">Your message reached the NaWe team. We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <F label="Name" required err={errors.name}><Input value={f.name} maxLength={100} onChange={(e) => setF({ ...f, name: e.target.value })} /></F>
                <F label="Email" required err={errors.email}><Input type="email" value={f.email} maxLength={255} onChange={(e) => setF({ ...f, email: e.target.value })} /></F>
              </div>
              <F label="Organization (optional)"><Input value={f.organization} maxLength={120} onChange={(e) => setF({ ...f, organization: e.target.value })} /></F>
              <F label="Topic" required err={errors.kind}>
                <div className="flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <button key={k} type="button" aria-pressed={f.kind === k} onClick={() => setF({ ...f, kind: k })}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${f.kind === k ? "border-transparent bg-brand-gradient font-medium text-primary-foreground" : "border-border bg-secondary text-secondary-foreground hover:border-primary"}`}>{k}</button>
                  ))}
                </div>
              </F>
              <F label="Message" required err={errors.message}><Textarea rows={4} value={f.message} maxLength={2000} onChange={(e) => setF({ ...f, message: e.target.value })} /></F>
              <Button type="submit" disabled={busy} className="h-12 w-full bg-brand-gradient font-display font-semibold text-primary-foreground hover:opacity-90">{busy ? "Sending…" : "Send message"}</Button>
            </form>
          )}
        </Panel>
      </div>
    </PageShell>
  );
}

function F({ label, err, required, children }: { label: string; err?: string | undefined; required?: boolean | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}{required && <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>}</Label>
      {children}
      {err && <p className="text-sm text-destructive">{err}</p>}
    </div>
  );
}
*/
