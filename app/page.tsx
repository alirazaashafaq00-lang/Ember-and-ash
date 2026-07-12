import HeroSection from "@/components/ui/HeroSection";
import MenuCard from "@/components/ui/MenuCard";
import Testimonials from "@/components/ui/Testimonials";
import Link from "next/link";
import { menuItems } from "@/lib/data";

const highlights = menuItems.filter((item) =>
  ["f2", "m1", "f1", "d1"].includes(item.id)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="bg-ash px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
              The philosophy
            </p>
            <h2 className="burn-line mt-3 inline-block font-display text-3xl italic text-ink md:text-4xl">
              One fire, every dish
            </h2>
          </div>
          <div className="space-y-5 font-body text-[15px] leading-relaxed text-ink/80">
            <p>
              We built Ember &amp; Ash around a single constraint: nothing
              leaves the kitchen without meeting live coals first. No gas
              flame, no shortcuts — just applewood, mesquite, and whatever
              embers happen to be glowing that night.
            </p>
            <p>
              It means the pomfret takes longer. It means the lamb chops
              rest exactly as long as the fire demands, not the clock.
              What comes to your table always still carries a little smoke.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-char px-6 py-24 text-ash">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
                From tonight's ticket rail
              </p>
              <h2 className="burn-line burn-line-brass mt-3 inline-block font-display text-3xl italic md:text-4xl">
                A few things worth ordering
              </h2>
            </div>
            <Link
              href="/menu"
              className="font-mono text-xs uppercase tracking-widest2 text-ember hover:text-brass"
            >
              Full menu →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="bg-ember px-6 py-16 text-ash">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display text-3xl italic md:text-4xl">
            Tables go fast on weekends.
          </h2>
          <Link
            href="/reservations"
            className="rounded-sm bg-char px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-ash transition-colors hover:bg-ink"
          >
            Reserve a table
          </Link>
        </div>
      </section>
    </>
  );
}
