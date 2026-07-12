import { Metadata } from "next";
import ReservationForm from "@/components/ui/ReservationForm";
import { restaurantInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: `Reservations — ${restaurantInfo.name}`,
};

export default function ReservationsPage() {
  return (
    <section className="bg-ash px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
            Book a table
          </p>
          <h1 className="burn-line mt-3 inline-block font-display text-4xl italic text-ink md:text-5xl">
            Reservations
          </h1>
          <p className="mt-6 max-w-sm font-body text-[15px] leading-relaxed text-ink/75">
            Weekend tables tend to go within the first few days of the
            month. If you're a party of eight or more, call the restaurant
            directly and we'll set up the long table by the pass.
          </p>

          <dl className="mt-10 space-y-4 font-mono text-sm text-smoke">
            <div className="flex justify-between gap-6 border-b border-brass/20 pb-3">
              <dt>Phone</dt>
              <dd className="text-ink">{restaurantInfo.phone}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-brass/20 pb-3">
              <dt>Address</dt>
              <dd className="text-right text-ink">{restaurantInfo.address}</dd>
            </div>
            {restaurantInfo.hours.map((h) => (
              <div
                key={h.day}
                className="flex justify-between gap-6 border-b border-brass/20 pb-3"
              >
                <dt>{h.day}</dt>
                <dd className="text-ink">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="ticket px-8 py-10">
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
