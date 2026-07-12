import { Metadata } from "next";
import MenuCard from "@/components/ui/MenuCard";
import { menuItems, restaurantInfo } from "@/lib/data";
import { MenuCategory } from "@/types";

export const metadata: Metadata = {
  title: `Menu — ${restaurantInfo.name}`,
};

const categories: MenuCategory[] = [
  "Starters",
  "From the Fire",
  "Mains",
  "Desserts",
  "Drinks",
];

export default function MenuPage() {
  return (
    <>
      <section className="bg-char px-6 py-20 text-ash">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
            The ticket rail
          </p>
          <h1 className="burn-line burn-line-brass mt-3 inline-block font-display text-4xl italic md:text-5xl">
            Our menu
          </h1>
          <p className="mt-6 max-w-lg font-body text-ash/70">
            Everything below has spent real time over coals. Prices are in
            rupees, per plate, and change slightly with what the fire and
            the market give us that day.
          </p>
        </div>
      </section>

      <nav className="sticky top-[65px] z-40 border-b border-brass/25 bg-ash/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-6 py-4">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className="whitespace-nowrap font-mono text-xs uppercase tracking-widest2 text-smoke hover:text-ember"
            >
              {cat}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-6 py-16">
        {categories.map((cat) => {
          const items = menuItems.filter((item) => item.category === cat);
          if (items.length === 0) return null;

          return (
            <section
              key={cat}
              id={cat.toLowerCase().replace(/\s+/g, "-")}
              className="mb-20 scroll-mt-32"
            >
              <h2 className="burn-line mb-10 inline-block font-display text-2xl italic text-ink md:text-3xl">
                {cat}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
