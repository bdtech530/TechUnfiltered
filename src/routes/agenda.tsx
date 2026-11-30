import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Panel, RegisterCta } from "@/components/site-shell";
import { EVENT } from "@/lib/event";

export const Route = createFileRoute("/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda — Tech Unfiltered by NaWe" },
      { name: "description", content: "The 105-minute Tech Unfiltered program: talks, the NaWe PathFinder Sprint, the Engineer's Roadmap and open Q&A." },
      { property: "og:title", content: "Tech Unfiltered agenda" },
      { property: "og:description", content: `${EVENT.dateLabel}, from ${EVENT.timeLabel} at ${EVENT.venue}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Agenda,
});

const AGENDA = [
  ["Opening", "Welcome and opening by the Coordinator of American Corner"],
  ["Session 1", "From Classroom to Real World Impact — Engr. Ramish"],
  ["Session 2", "Explore the Tech Landscape — Engr. Etienne"],
  ["Session 3", "Tech Myths and Facts — Engr. Reuben"],
  ["Session 4", "Real Stories, Real Paths — Karl and Etienne"],
  ["Session 5", "The NaWe PathFinder Sprint — Engr. Calvin"],
  ["Session 6", "The Engineer's Roadmap: From Learning to Building — Engr. Karl"],
  ["Session 7", "Panel Discussion and Audience Q&A"],
  ["Closing", "Closing and the NaWe Next Step"],
];

const SPRINT = [
  ["Discover Your Tech DNA", "4 min", "Answer simple questions about the problems you enjoy solving, the activities that interest you, and how you prefer to work. No right or wrong answers."],
  ["Match Your Curiosity", "5 min", "Use the NaWe PathFinder card to connect your answers to possible technology paths."],
  ["Choose Your Two Paths", "5 min", "Select two fields to explore further, what attracts you to each, and one question you'd like answered."],
  ["Make Your First Move", "4 min", "Complete your Tech Direction Map: one field, one beginner-friendly skill or project, and one action for the next seven days."],
  ["Share the Discovery", "2 min", "A few volunteers share their chosen paths and first steps."],
];

const PATHS = [
  ["The Builder", "Software Development"],
  ["The Intelligence Explorer", "AI and Data"],
  ["The Digital Defender", "Cybersecurity"],
  ["The Connector", "Networking and Cloud"],
  ["The Systems Maker", "Hardware and Embedded Systems"],
  ["The Experience Creator", "UI/UX and Product Design"],
];

const ROADMAP = [
  ["Year 1", "Build Foundations", "Learn programming fundamentals, strengthen problem-solving, understand core concepts, and explore different technology fields."],
  ["Year 2", "Experiment", "Build small projects, learn relevant tools, explore two or three areas, and collaborate with other students."],
  ["Year 3", "Build Depth", "Focus more deeply on a preferred area, build substantial projects, seek practical experience, and explore internships or mentorship."],
  ["Year 4", "Demonstrate Capability", "Complete a strong final-year project, document work, prepare a portfolio or technical CV, and explore employment or entrepreneurial opportunities."],
];

function Agenda() {
  return (
    <PageShell
      eyebrow={`${EVENT.dateLabel} · ${EVENT.timeLabel}`}
      title={<>The <span className="text-brand-gradient">program</span></>}
      intro="About 105 minutes of practical presentations, real-life experiences from technology professionals, interactive activities, a career-discovery exercise, and an open question-and-answer session."
    >
      <div className="divide-y divide-border rounded-2xl border border-border">
        {AGENDA.map(([t, a]) => (
          <div key={t} className="grid gap-1 p-5 md:grid-cols-[6rem_1fr] md:items-center">
            <span className="text-sm text-muted-foreground">{t}</span>
            <span className="font-medium">{a}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Event starts at {EVENT.timeLabel}. Session times to be confirmed.</p>

      <h2 className="mt-16 font-display text-3xl font-bold">The NaWe PathFinder Sprint</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">The signature interactive activity, led by Engr. Calvin. A fun, structured starting point for exploration — not a career test. Every participant leaves with two areas to explore and one practical next step.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-5">
        {SPRINT.map(([t, d, x], i) => (
          <Panel key={t} className="!p-5">
            <p className="text-xs font-semibold text-accent">STEP {i + 1} · {d}</p>
            <h3 className="mt-2 font-display font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{x}</p>
          </Panel>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {PATHS.map(([l, f]) => (
          <div key={l} className="rounded-xl bg-secondary p-4"><p className="font-display font-semibold">{l}</p><p className="text-sm text-muted-foreground">{f}</p></div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-3xl font-bold">The Engineer's Roadmap</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">A flexible guide, not a rigid timeline. You don't need to master everything at once.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {ROADMAP.map(([y, t, d]) => (
          <Panel key={y} className="!p-5"><p className="text-sm font-semibold text-primary">{y}</p><h3 className="mt-1 font-display font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></Panel>
        ))}
      </div>
      <p className="mt-6 text-center font-display text-xl font-semibold">Learn → Experiment → Build → Share → Improve</p>

      <h2 className="mt-16 font-display text-3xl font-bold">Moments to remember</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Panel><h3 className="font-display font-semibold">Tech Myth or Fact</h3><p className="mt-2 text-sm text-muted-foreground">Vote on statements like “You need an expensive computer to start learning software development.” True, false, or it depends?</p></Panel>
        <Panel><h3 className="font-display font-semibold">The One-Minute Tech Challenge</h3><p className="mt-2 text-sm text-muted-foreground">Name a problem on campus or in your community that technology could help solve.</p></Panel>
        <Panel><h3 className="font-display font-semibold">Take-Home Tech Direction Map</h3><p className="mt-2 text-sm text-muted-foreground">Keep your personal worksheet as a reminder of your chosen areas and next steps.</p></Panel>
      </div>
      <RegisterCta />
    </PageShell>
  );
}
