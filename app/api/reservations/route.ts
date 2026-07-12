import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, notes } = body;

    if (!name || !email || !phone || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const result = await db.collection("reservations").insertOne({
      name,
      email,
      phone,
      date,
      time,
      guests: Number(guests) || 2,
      notes: notes || "",
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error("Reservation save error:", error);
    return NextResponse.json(
      { error: "Failed to save reservation. Check your MONGODB_URI." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = await getDb();
    const reservations = await db
      .collection("reservations")
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("Reservation fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch reservations. Check your MONGODB_URI." },
      { status: 500 }
    );
  }
}
