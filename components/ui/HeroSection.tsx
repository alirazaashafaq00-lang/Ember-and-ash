import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-char text-ash">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/70 to-char/20" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col px-6 py-28 md:py-40">
        <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
          Bandra, Mumbai — since 2021
        </p>

        <h1 className="mt-6 max-w-2xl font-display text-5xl italic leading-[1.05] md:text-7xl">
          Cooked over{" "}
          <span className="burn-line not-italic text-ember">coals</span>,
          not convenience.
        </h1>

        <p className="mt-6 max-w-md font-body text-base text-ash/70 md:text-lg">
          There is no gas line in this kitchen. Every plate that reaches your
          table has spent time in front of an open fire — that's the whole
          menu, really.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/reservations"
            className="rounded-sm bg-ember px-7 py-3 font-mono text-xs uppercase tracking-widest2 transition-colors hover:bg-brass"
          >
            Reserve a table
          </Link>
          <Link
            href="/menu"
            className="rounded-sm border border-ash/30 px-7 py-3 font-mono text-xs uppercase tracking-widest2 transition-colors hover:border-ash hover:bg-ash/10"
          >
            View the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
