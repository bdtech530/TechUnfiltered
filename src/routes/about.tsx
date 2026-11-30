import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Panel, RegisterCta } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Why attend — Tech Unfiltered by NaWe" },
      { name: "description", content: "Tech Unfiltered helps beginner tech students at the University of Buea find a clearer next step in their tech journey." },
      { property: "og:title", content: "Why attend Tech Unfiltered" },
      { property: "og:description", content: "Beyond the Hype: The Truth About Tech, the Paths Ahead." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const PROBLEMS = [
  ["Career uncertainty", "Students are unsure which technology fields exist and which might suit their interests."],
  ["Information overload", "Online tutorials, trends, and advice often leave beginners unsure of what to learn first."],
  ["The theory-to-practice gap", "Students may understand classroom concepts but struggle to apply them to practical problems."],
  ["Unclear learning priorities", "Many students do not know which skills, tools, or projects to focus on at their current level."],
  ["Limited exposure", "Beginners may lack opportunities to learn directly from experienced students, professionals, and people building technology products."],
  ["Lack of direction and community", "Students often try to figure everything out alone, without a supportive environment for learning, experimentation, and collaboration."],
];

const OBJECTIVES = [
  ["Improve awareness", "Discover the major fields within technology and how they relate to one another."],
  ["Create clarity", "Understand the difference between studying technology academically and developing practical industry skills."],
  ["Encourage informed exploration", "Identify at least two technology fields you would like to investigate further."],
  ["Promote practical learning", "See how to progress from foundational knowledge to experimentation, projects, collaboration, and professional opportunities."],
  ["Connect with experience", "Learn from technology professionals and experienced builders."],
  ["Encourage action", "Leave with at least one realistic next step in your technology journey."],
];

const AUDIENCE = [
  "Year 1 and Year 2 Computer Engineering students at the University of Buea.",
  "Beginner-level students studying Computer Science, Software Engineering, Information Technology, and related fields.",
  "University students interested in technology but uncertain about their career direction.",
  "Young people who want to understand how to begin learning practical technology skills.",
];

function About() {
  return (
    <PageShell
      eyebrow="Why attend"
      title={<>Something more valuable than <span className="text-brand-gradient">inspiration</span></>}
      intro="Many students enter university excited about technology but uncertain about what comes next. TECH UNFILTERED is a student-focused technology orientation and career discovery event that gives you a clearer next step."
    >
      <h2 className="font-display text-2xl font-semibold">The problem we want to solve</h2>
      <p className="mt-2 text-muted-foreground">The gap between studying technology and understanding the tech industry.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {PROBLEMS.map(([t, d]) => (
          <Panel key={t}><h3 className="font-display font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></Panel>
        ))}
      </div>

      <h2 className="mt-16 font-display text-2xl font-semibold">What you'll walk away with</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {OBJECTIVES.map(([t, d], i) => (
          <div key={t} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <span className="font-display text-sm font-semibold text-primary">0{i + 1}</span>
            <div><h3 className="font-display font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Panel>
          <h2 className="font-display text-2xl font-semibold">Who it's for</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">{AUDIENCE.map((a) => <li key={a}>— {a}</li>)}</ul>
          <p className="mt-4 text-sm">The program prioritizes beginners. Attendance target: 40–60 participants.</p>
        </Panel>
        <Panel>
          <h2 className="font-display text-2xl font-semibold">The vision behind it</h2>
          <p className="mt-4 text-muted-foreground">NaWe, meaning “it is us” in Cameroonian Pidgin, is built around the idea that technology should be something young people can understand, explore, and contribute to together.</p>
          <p className="mt-3 text-muted-foreground">Young people should not simply consume technology. They should be equipped to understand it, build with it, and use it to solve real problems in their communities.</p>
          <p className="mt-3 font-display font-semibold">Belong. Build. Become.</p>
        </Panel>
      </div>
      <RegisterCta />
    </PageShell>
  );
}
