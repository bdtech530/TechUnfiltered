import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { submitRegistration } from "@/lib/registration-functions";
import { registrationSchema } from "@/lib/registration-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SiteHeader, SiteFooter, PageBackdrop } from "@/components/site-shell";
import { EVENT } from "@/lib/event";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Register Tech Unfiltered by NaWe" },
      {
        name: "description",
        content:
          "Save your seat at Tech Unfiltered, a NaWe session for young people curious about careers in tech.",
      },
      { property: "og:title", content: "Register — Tech Unfiltered by NaWe" },
      {
        property: "og:description",
        content: "Save your seat at Tech Unfiltered. Belong. Build. Become.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const AGE = ["Under 16", "16–18", "19–24", "25–30", "Over 30"];
const STATUS = [
  "Secondary / high school student",
  "University student",
  "Graduate / job seeking",
  "Working professional",
  "Entrepreneur",
  "Other",
];
const INTERESTS = [
  "Software development",
  "UI/UX design",
  "Data & AI",
  "Cybersecurity",
  "Digital marketing",
  "Entrepreneurship & startups",
  "Hardware & electronics",
  "Not sure yet",
];
const LEVEL = [
  "Complete beginner",
  "I've tried a little",
  "I build things regularly",
];
const OUTCOMES = [
  "Discover a tech career path",
  "Meet mentors & peers",
  "Learn practical skills",
  "Find a project or team",
  "Join the NaWe community",
];
const ATTEND = [
  "Yes, I'll be there",
  "Maybe",
  "Can't make it, but keep me posted",
];
const TIMES = [
  "Weekday evenings",
  "Saturday morning",
  "Saturday afternoon",
  "Sunday afternoon",
];
const HEARD = [
  "WhatsApp",
  "Friend / classmate",
  "School",
  "Social media",
  "Other",
];

type Form = {
  full_name: string;
  email: string;
  phone: string;
  age_range: string;
  city: string;
  institution: string;
  status: string;
  interests: string[];
  experience_level: string;
  expectations: string;
  hoped_outcome: string;
  attendance: string;
  preferred_times: string[];
  heard_from: string;
  consent: boolean;
  image_consent: boolean;
};

const empty: Form = {
  full_name: "",
  email: "",
  phone: "",
  age_range: "",
  city: "",
  institution: "",
  status: "",
  interests: [],
  experience_level: "",
  expectations: "",
  hoped_outcome: "",
  attendance: "",
  preferred_times: [],
  heard_from: "",
  consent: false,
  image_consent: false,
};

function Index() {
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (done) return;
    const update = () => {
      const el = formRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.8 - rect.top) / (rect.height + vh * 0.6)),
      );
      setProgress(progress);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [done]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: "interests" | "preferred_times", v: string) =>
    set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = registrationSchema.safeParse(f);
    if (!r.success) {
      const errs: Partial<Record<keyof Form, string>> = {};
      r.error.issues.forEach((i) => {
        errs[i.path[0] as keyof Form] ??= i.message;
      });
      setErrors(errs);
      toast.error("Please check the highlighted fields");
      document
        .getElementById(`f-${Object.keys(errs)[0]}-wrap`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setBusy(true);
    const d = r.data;
    try {
      await submitRegistration({ data: d });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("[Registration] Submission failed", error);
      const message = error instanceof Error ? error.message : "";
      toast.error(
        message.includes("DATABASE_URL")
          ? "Registration is not configured yet. Please contact the organizer."
          : "Unable to reach the registration service. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground font-sans">
      <PageBackdrop />
      <div className="relative z-10">
        <SiteHeader />

        <section className="relative mx-auto max-w-5xl overflow-hidden px-6 pb-12 pt-8">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            NaWe presents · {EVENT.dateLabel} · {EVENT.timeLabel} ·{" "}
            {EVENT.venue}
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-tight md:text-7xl">
            Tech <span className="text-brand-gradient">Unfiltered</span>
          </h1>
          <p className="mt-3 font-display text-xl font-medium">
            Beyond the Hype: The Truth About Tech, the Paths Ahead
          </p>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            A student-focused technology orientation and career discovery event.
            Explore the major tech fields, hear real stories from professionals,
            and leave with two paths to explore and one clear next step.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-display text-sm font-medium">
            {["Belong", "Build", "Become"].map((w) => (
              <span
                key={w}
                className="rounded-full border border-border px-4 py-1.5"
              >
                {w}.
              </span>
            ))}
          </div>
        </section>

        <main className="mx-auto max-w-3xl px-6 pb-24">
          {done ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center">
              <img
                src="/Logo%20Mark.png"
                alt=""
                className="mx-auto h-16 w-16 rounded-xl"
              />
              <h2 className="mt-6 font-display text-3xl font-bold">
                You're in, {f.full_name.split(" ")[0]}!
              </h2>
              <p className="mt-3 text-muted-foreground">
                Your registration is saved. Welcome to NaWe!
              </p>
              <div className="mt-8 space-y-4">
                <p className="text-sm text-muted-foreground">
                  Join the Tech Unfiltered WhatsApp group for updates:
                </p>
                <a
                  href="https://l1nk.dev/l38avus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 mt-4 px-6 py-3 bg-brand-gradient text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-colors"
                >
                  📱 Join WhatsApp Group
                </a>
              </div>
              <Button
                className="mt-6"
                variant="secondary"
                onClick={() => {
                  setF(empty);
                  setDone(false);
                }}
              >
                Register someone else
              </Button>
            </div>
          ) : (
            <div ref={formRef} className="relative pl-6 md:pl-10">
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-0 top-6 w-[3px] overflow-hidden rounded-full bg-border md:left-2"
              >
                <div
                  className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary to-accent will-change-transform"
                  style={{
                    height: `${Math.min(Math.max(progress, 0), 1) * 100}%`,
                  }}
                />
              </div>
              {[0.02, 0.3, 0.55, 0.8].map((t, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{ top: `${8 + i * 26}%` }}
                  className={`absolute left-0 h-4 w-4 -translate-x-[6.5px] rounded-full border-2 transition-colors duration-300 md:left-2 ${progress >= t ? "border-primary bg-primary shadow-[0_0_12px_rgba(34,197,94,0.6)]" : "border-border bg-card"}`}
                />
              ))}
              <form onSubmit={submit} noValidate className="space-y-8">
                <Card n="01" title="About you">
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field
                      id="full_name"
                      label="Full name"
                      required
                      err={errors.full_name}
                    >
                      <Input
                        id="f-full_name"
                        value={f.full_name}
                        onChange={(e) => set("full_name", e.target.value)}
                        maxLength={100}
                      />
                    </Field>
                    <Field id="email" label="Email" required err={errors.email}>
                      <Input
                        id="f-email"
                        type="email"
                        value={f.email}
                        onChange={(e) => set("email", e.target.value)}
                        maxLength={255}
                      />
                    </Field>
                    <Field
                      id="phone"
                      label="Phone / WhatsApp"
                      required
                      err={errors.phone}
                    >
                      <Input
                        id="f-phone"
                        type="tel"
                        placeholder="+237 6XX XXX XXX"
                        value={f.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        maxLength={30}
                      />
                    </Field>
                    <Field id="city" label="City" required err={errors.city}>
                      <Input
                        id="f-city"
                        value={f.city}
                        onChange={(e) => set("city", e.target.value)}
                        maxLength={80}
                      />
                    </Field>
                    <Field
                      id="institution"
                      label="School / university / company (optional)"
                      className="md:col-span-2"
                    >
                      <Input
                        id="f-institution"
                        value={f.institution}
                        onChange={(e) => set("institution", e.target.value)}
                        maxLength={120}
                      />
                    </Field>
                  </div>
                  <Field
                    id="age_range"
                    label="Age range"
                    required
                    err={errors.age_range}
                  >
                    <Chips
                      options={AGE}
                      value={[f.age_range]}
                      onPick={(v) => set("age_range", v)}
                    />
                  </Field>
                  <Field
                    id="status"
                    label="What best describes you?"
                    required
                    err={errors.status}
                  >
                    <Chips
                      options={STATUS}
                      value={[f.status]}
                      onPick={(v) => set("status", v)}
                    />
                  </Field>
                </Card>

                <Card n="02" title="Your interests">
                  <Field
                    id="interests"
                    label="Which areas excite you? Pick all that apply."
                    required
                    err={errors.interests}
                  >
                    <Chips
                      options={INTERESTS}
                      value={f.interests}
                      onPick={(v) => toggle("interests", v)}
                    />
                  </Field>
                  <Field
                    id="experience_level"
                    label="Your experience with tech"
                    required
                    err={errors.experience_level}
                  >
                    <Chips
                      options={LEVEL}
                      value={[f.experience_level]}
                      onPick={(v) => set("experience_level", v)}
                    />
                  </Field>
                </Card>

                <Card n="03" title="Your expectations">
                  <Field
                    id="hoped_outcome"
                    label="Main thing you want to walk away with"
                  >
                    <Chips
                      options={OUTCOMES}
                      value={[f.hoped_outcome]}
                      onPick={(v) =>
                        set("hoped_outcome", f.hoped_outcome === v ? "" : v)
                      }
                    />
                  </Field>
                  <Field
                    id="expectations"
                    label="What do you expect from Tech Unfiltered? Any question you want answered?"
                    required
                    err={errors.expectations}
                  >
                    <Textarea
                      id="f-expectations"
                      rows={4}
                      value={f.expectations}
                      onChange={(e) => set("expectations", e.target.value)}
                      maxLength={1000}
                    />
                  </Field>
                </Card>

                <Card n="04" title="Your availability">
                  <Field
                    id="attendance"
                    label="Will you attend the event?"
                    required
                    err={errors.attendance}
                  >
                    <Chips
                      options={ATTEND}
                      value={[f.attendance]}
                      onPick={(v) => set("attendance", v)}
                    />
                  </Field>
                  <Field
                    id="preferred_times"
                    label="When works best for future NaWe sessions?"
                  >
                    <Chips
                      options={TIMES}
                      value={f.preferred_times}
                      onPick={(v) => toggle("preferred_times", v)}
                    />
                  </Field>
                  <Field
                    id="heard_from"
                    label="How did you hear about us? (optional)"
                  >
                    <Chips
                      options={HEARD}
                      value={[f.heard_from]}
                      onPick={(v) =>
                        set("heard_from", f.heard_from === v ? "" : v)
                      }
                    />
                  </Field>
                </Card>

                <div id="f-consent-wrap">
                  <label className="flex items-start gap-3 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={f.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span>
                      I agree that NaWe can store my details and contact me
                      about this event and future community sessions.{" "}
                      <span className="text-destructive" aria-hidden="true">
                        *
                      </span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div id="f-image_consent-wrap">
                  <label className="flex items-start gap-3 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={f.image_consent}
                      onChange={(e) => set("image_consent", e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span>
                      I agree that NaWe can take and use photos/videos of me
                      from this event for community posts, reports, and
                      promotional materials.{" "}
                      <span className="text-destructive" aria-hidden="true">
                        *
                      </span>
                    </span>
                  </label>
                  {errors.image_consent && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.image_consent}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={busy}
                  size="lg"
                  className="h-14 w-full bg-brand-gradient font-display text-base font-semibold text-primary-foreground hover:opacity-90"
                >
                  {busy ? "Saving…" : "Save my seat"}
                </Button>
              </form>
            </div>
          )}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

function Card({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-6 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm font-semibold text-accent">
          {n}
        </span>
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({
  id,
  label,
  err,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  err?: string | undefined;
  required?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div id={`f-${id}-wrap`} className={`space-y-2 ${className ?? ""}`}>
      <Label htmlFor={`f-${id}`} className="text-sm font-medium">
        {label}
        {required && (
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {err && <p className="text-sm text-destructive">{err}</p>}
    </div>
  );
}

function Chips({
  options,
  value,
  onPick,
}: {
  options: string[];
  value: string[];
  onPick: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            type="button"
            key={o}
            onClick={() => onPick(o)}
            aria-pressed={on}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${on ? "border-transparent bg-brand-gradient font-medium text-primary-foreground" : "border-border bg-secondary text-secondary-foreground hover:border-primary"}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
