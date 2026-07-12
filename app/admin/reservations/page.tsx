import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

interface ReservationDoc {
  _id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
  createdAt: string;
}

async function getReservations(): Promise<{
  reservations: ReservationDoc[];
  error: string | null;
}> {
  try {
    const db = await getDb();
    const docs = await db
      .collection("reservations")
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    return {
      reservations: JSON.parse(JSON.stringify(docs)),
      error: null,
    };
  } catch (err) {
    return {
      reservations: [],
      error:
        err instanceof Error
          ? err.message
          : "Could not connect to the database",
    };
  }
}

export default async function AdminReservationsPage() {
  const { reservations, error } = await getReservations();

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest2 text-brass">
        Admin — testing only
      </p>
      <h1 className="mt-3 font-display text-3xl italic text-ink">
        Reservations in MongoDB
      </h1>

      {error && (
        <div className="mt-6 rounded-sm border border-ember/40 bg-ember/10 p-4 font-mono text-sm text-ember">
          Connection failed: {error}
          <br />
          Check that MONGODB_URI is set correctly in .env.local.
        </div>
      )}

      {!error && reservations.length === 0 && (
        <p className="mt-6 font-body text-smoke">
          No reservations yet. Submit the reservation form, then refresh
          this page.
        </p>
      )}

      {!error && reservations.length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left font-mono text-sm">
            <thead>
              <tr className="border-b border-brass/30 text-smoke">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Phone</th>
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Time</th>
                <th className="py-2 pr-4">Guests</th>
                <th className="py-2 pr-4">Saved at</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r._id} className="border-b border-brass/10">
                  <td className="py-2 pr-4 text-ink">{r.name}</td>
                  <td className="py-2 pr-4">{r.email}</td>
                  <td className="py-2 pr-4">{r.phone}</td>
                  <td className="py-2 pr-4">{r.date}</td>
                  <td className="py-2 pr-4">{r.time}</td>
                  <td className="py-2 pr-4">{r.guests}</td>
                  <td className="py-2 pr-4">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
