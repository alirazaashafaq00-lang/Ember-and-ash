import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="ticket px-6 pb-6 shadow-sm shadow-ink/5">
      <div className="ticket-tear flex items-baseline justify-between gap-4 pb-3">
        <h3 className="font-display text-lg text-ink">{item.name}</h3>
        <span className="whitespace-nowrap font-mono text-sm text-ember">
          {formatPrice(item.price)}
        </span>
      </div>
      <p className="pt-3 font-body text-sm text-smoke">{item.description}</p>
      {item.tags && item.tags.length > 0 && (
        <div className="mt-3 flex gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-brass/15 px-2 py-1 font-mono text-[10px] uppercase tracking-widest2 text-brass"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
