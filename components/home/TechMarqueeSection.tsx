import type { z } from "zod";

import { Badge } from "@/components/ui/Badge";
import { Marquee } from "@/components/ui/Marquee";
import type { TechMarqueeItemSchema } from "@/content/home";

type TechItem = z.infer<typeof TechMarqueeItemSchema>;

interface TechMarqueeSectionProps {
  items: TechItem[];
}

export function TechMarqueeSection({ items }: TechMarqueeSectionProps) {
  return (
    <div className="bg-sun border-ink border-y-[2.5px] py-4">
      <Marquee speed={28} className="border-none bg-transparent py-0">
        <div className="flex items-center gap-6">
          {items.map((tech) => (
            <div
              key={tech.name}
              className="border-ink bg-paper shadow-hard-xs flex items-center gap-2 rounded-lg border-[2px] px-4 py-1.5"
            >
              <span className="font-display text-ink text-sm font-black">
                {tech.name}
              </span>
              {tech.category && (
                <Badge variant="mint" pill>
                  {tech.category}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
