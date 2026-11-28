import { Clock, Heart } from "lucide-react";
import type { ExperienceTeaser } from "@/lib/content";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

// Static preview of an experience in development. Same card markup and styles
// as ExperienceCard, minus the commercial details (price, spend, location).
// ExperienceCard itself is kept unchanged for possible future reuse.
export function ExperienceTeaserCard({ teaser }: { teaser: ExperienceTeaser }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[7px] border border-line bg-surface shadow-soft">
      <ImagePlaceholder label={teaser.title} variant={teaser.imageVariant} />

      <div className="flex flex-1 flex-col gap-3 p-[18px]">
        <div>
          <h3 className="text-[16px] font-semibold text-ink">{teaser.title}</h3>
          <p className="mt-2 text-small text-ink-soft">{teaser.description}</p>
        </div>

        <div className="flex items-center gap-4 text-[13px] text-ink-muted">
          <span className="flex items-center gap-1.5">
            <Clock aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            {teaser.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Heart aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            {teaser.moodLabel}
          </span>
        </div>

        <p className="mt-auto pt-1 text-[13px] font-medium text-accent">{teaser.status}</p>
      </div>
    </div>
  );
}
