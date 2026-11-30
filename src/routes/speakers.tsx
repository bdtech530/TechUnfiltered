import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Panel, RegisterCta } from "@/components/site-shell";

export const Route = createFileRoute("/speakers")({
  head: () => ({
    meta: [
      { title: "Speakers — Tech Unfiltered by NaWe" },
      { name: "description", content: "Meet the people sharing honest tech stories and practical guidance at Tech Unfiltered." },
      { property: "og:title", content: "Tech Unfiltered speakers" },
      { property: "og:description", content: "Honest experiences, including setbacks and lessons learned." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Speakers,
});

const SPEAKERS = [
  { name: "Engr. Ramish", role: "Speaker", sessions: ["From Classroom to Real World Impact"], about: "What Computer Engineering actually involves, why foundational subjects matter, and how classroom knowledge becomes real projects." },
  { name: "Engr. Etienne", role: "Speaker", sessions: ["Explore the Tech Landscape", "Real Stories, Real Paths"], about: "What people in software, AI and data, cybersecurity, networking and cloud, hardware, and UI/UX actually do — and a beginner-friendly project for each." },
  { name: "Engr. Reuben", role: "Speaker", sessions: ["Tech Myths and Facts"], about: "Separating common tech myths from facts in an interactive audience challenge." },
  { name: "Engr. Karl", role: "Speaker", sessions: ["Real Stories, Real Paths", "The Engineer's Roadmap: From Learning to Building"], about: "How he got into tech, the lessons along the way, and a flexible roadmap from learning to building." },
  { name: "Engr. Calvin", role: "Session lead", sessions: ["The NaWe PathFinder Sprint"], about: "Guides every participant to two areas to explore and one practical next step." },
];

function Speakers() {
  return (
    <PageShell
      eyebrow="Speakers"
      title={<>Real stories, <span className="text-brand-gradient">real paths</span></>}
      intro="Speakers are encouraged to share honest experiences, including setbacks and lessons learned, rather than delivering only motivational speeches."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {SPEAKERS.map((s) => (
          <Panel key={s.name}>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient font-display text-xl font-bold text-primary-foreground">{s.name.replace(/^(Engr?\.\s)/, "")[0]}</div>
              <div><h2 className="font-display text-xl font-semibold">{s.name}</h2><p className="text-sm text-muted-foreground">{s.role}</p></div>
            </div>
            <ul className="mt-4 space-y-1">{s.sessions.map((x) => <li key={x} className="text-sm font-medium text-primary">{x}</li>)}</ul>
            <p className="mt-3 text-sm text-muted-foreground">{s.about}</p>
          </Panel>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">One additional guest speaker is to be confirmed. The session is hosted by a moderator with support from the NaWe team.</p>
      <RegisterCta />
    </PageShell>
  );
}
