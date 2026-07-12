import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-ash px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
          Notes from the pass
        </p>
        <h2 className="burn-line mt-3 inline-block font-display text-3xl italic text-ink md:text-4xl">
          What tables are saying
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="flex h-full flex-col justify-between border-l-2 border-brass/40 pl-5"
            >
              <blockquote className="font-body text-[15px] leading-relaxed text-ink/85">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest2 text-smoke">
                {t.author} — {t.context}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
