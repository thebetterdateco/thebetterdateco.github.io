import type { ExperienceQuality } from "@/lib/content";

// Static informational card (formerly the clickable mood-selector card).
export function MoodCard({ quality }: { quality: ExperienceQuality }) {
  const Icon = quality.icon;

  return (
    <div className="flex flex-col items-center gap-4 rounded-[8px] border border-line bg-surface px-7 py-8 text-center shadow-soft">
      <Icon aria-hidden="true" className="h-10 w-10 text-accent" strokeWidth={1.5} />
      <h3 className="font-display text-card text-accent">{quality.title}</h3>
      <p className="text-body text-ink-soft">{quality.description}</p>
    </div>
  );
}
