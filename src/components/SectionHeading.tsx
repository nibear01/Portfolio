import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A section: the title is set as a heavy condensed block in a left column
 * that stays in view, the content runs in the right column.
 */
const SectionHeading = ({
  id,
  title,
  children,
  className,
  tone = "concrete",
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  tone?: "concrete" | "slab";
}) => (
  <section
    id={id}
    className={cn("concrete", tone === "slab" ? "bg-slab" : "bg-concrete", className)}
  >
    <div className="mx-auto grid max-w-[1320px] gap-10 px-6 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] md:gap-12 lg:px-10 lg:py-28">
      <h2
        className={cn(
          "type-block text-[64px] text-ink sm:text-[88px] md:sticky md:top-24 md:self-start",
          // Long words (Education) are sized to the left column so they never run into the content
          title.length > 6 ? "md:text-[min(calc(8.1vw-8px),96px)]" : "lg:text-[112px]",
        )}
      >
        <span data-reveal="mask">
          <span>{title}</span>
        </span>
      </h2>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default SectionHeading;
