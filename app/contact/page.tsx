import { Metadata } from "next";
import { restaurantInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: `Contact — ${restaurantInfo.name}`,
};

export default function ContactPage() {
  return (
    <section className="bg-ash px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
            Get in touch
          </p>
          <h1 className="burn-line mt-3 inline-block font-display text-4xl italic text-ink md:text-5xl">
            Contact us
          </h1>
          <p className="mt-6 max-w-sm font-body text-[15px] leading-relaxed text-ink/75">
            Questions about private events, press, or the menu — write to
            us directly and someone from the floor will reply within a day.
          </p>

          <div className="mt-10 space-y-6 font-mono text-sm">
            <div>
              <p className="text-smoke">Address</p>
              <p className="mt-1 text-ink">{restaurantInfo.address}</p>
            </div>
            <div>
              <p className="text-smoke">Phone</p>
              <p className="mt-1 text-ink">{restaurantInfo.phone}</p>
            </div>
            <div>
              <p className="text-smoke">Email</p>
              <p className="mt-1 text-ink">{restaurantInfo.email}</p>
            </div>
          </div>
        </div>

        <form className="ticket grid gap-5 px-8 py-10">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest2 text-smoke">
              Name
            </span>
            <input
              required
              name="name"
              placeholder="Your name"
              className="w-full rounded-sm border border-brass/35 bg-[#FBF8F1] px-3.5 py-2.5 font-body text-sm text-ink focus:outline-2 focus:outline-ember"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest2 text-smoke">
              Email
            </span>
            <input
              required
              type="email"
              name="email"
              placeholder="you@example.com"
              className="w-full rounded-sm border border-brass/35 bg-[#FBF8F1] px-3.5 py-2.5 font-body text-sm text-ink focus:outline-2 focus:outline-ember"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest2 text-smoke">
              Message
            </span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="How can we help?"
              className="w-full resize-none rounded-sm border border-brass/35 bg-[#FBF8F1] px-3.5 py-2.5 font-body text-sm text-ink focus:outline-2 focus:outline-ember"
            />
          </label>
          <button
            type="submit"
            className="mt-2 rounded-sm bg-ember px-7 py-3 font-mono text-xs uppercase tracking-widest2 text-ash transition-colors hover:bg-ink"
          >
            Send message
          </button>
          <p className="font-mono text-[11px] text-smoke">
            This form isn't wired to email yet — it'll post to /api/contact
            once the backend is connected.
          </p>
        </form>
      </div>
    </section>
  );
}
