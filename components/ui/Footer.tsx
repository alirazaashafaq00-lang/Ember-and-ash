import Link from "next/link";
import { restaurantInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-brass/25 bg-char text-ash/90">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl italic">Ember &amp; Ash</p>
          <p className="mt-3 max-w-xs font-body text-sm text-ash/60">
            Every dish here has met the coals. Nothing leaves our kitchen
            untouched by fire.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
            Hours
          </p>
          <ul className="mt-3 space-y-1.5 font-mono text-sm text-ash/75">
            {restaurantInfo.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-6">
                <span>{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
            Find us
          </p>
          <address className="mt-3 space-y-1.5 font-body text-sm not-italic text-ash/75">
            <p>{restaurantInfo.address}</p>
            <p>{restaurantInfo.phone}</p>
            <p>{restaurantInfo.email}</p>
          </address>
          <Link
            href="/reservations"
            className="mt-4 inline-block font-mono text-xs uppercase tracking-widest2 text-ember hover:text-brass"
          >
            Reserve a table →
          </Link>
        </div>
      </div>

      <div className="border-t border-ash/10 px-6 py-5 text-center font-mono text-[11px] text-ash/40">
        © {new Date().getFullYear()} Ember &amp; Ash, Bandra. All fires
        extinguished responsibly.
      </div>
    </footer>
  );
}
