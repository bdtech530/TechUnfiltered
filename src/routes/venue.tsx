import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Panel, RegisterCta } from "@/components/site-shell";
import { EVENT } from "@/lib/event";

export const Route = createFileRoute("/venue")({
  head: () => ({
    meta: [
      { title: "Venue — Tech Unfiltered by NaWe" },
      { name: "description", content: `Tech Unfiltered takes place at ${EVENT.venue}, on ${EVENT.dateLabel} at ${EVENT.timeLabel}.` },
      { property: "og:title", content: "Tech Unfiltered venue" },
      { property: "og:description", content: `${EVENT.venue} — ${EVENT.dateLabel} at ${EVENT.timeLabel}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Venue,
});

function Venue() {
  return (
    <PageShell
      eyebrow="Venue"
      title={<>American Corner, <span className="text-brand-gradient">University of Buea</span></>}
      intro={`An onsite, interactive, student-focused event. Starts at ${EVENT.timeLabel}.`}
    >
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[["Date", EVENT.dateLabel], ["Time", EVENT.timeLabel], ["Where", EVENT.venue], ["Format", "Onsite, interactive"], ["Bring", "Just your curiosity — worksheets and pens are provided"]].map(([k, v]) => (
            <Panel key={k} className="!p-5"><p className="text-xs font-semibold uppercase tracking-widest text-primary">{k}</p><p className="mt-1 font-display text-lg font-semibold">{v}</p></Panel>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Map to University of Buea"
            src="https://www.google.com/maps?q=University+of+Buea,+Cameroon&output=embed"
            className="h-full min-h-[420px] w-full"
            loading="lazy"
          />
        </div>
      </div>
      <RegisterCta />
    </PageShell>
  );
}
