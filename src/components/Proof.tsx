import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Verified facts from the work, each with a sodium tick. Real numbers only. */
const Proof = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={cn("flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2 tabular-nums", className)}>
    {items.map((item) => (
      <li key={item} className="inline-flex items-center gap-2">
        <Check size={14} strokeWidth={2.5} className="shrink-0 text-sodium" aria-hidden />
        {item}
      </li>
    ))}
  </ul>
);

export default Proof;
