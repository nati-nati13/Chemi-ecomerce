import { NextResponse } from "next/server";
import { connectDB, isDBConfigured } from "@/lib/db";
import { EventModel } from "@/models/Event";
import { eventInput } from "@/lib/validators";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = eventInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  if (!isDBConfigured()) {
    return NextResponse.json({ ok: true, noop: true });
  }
  try {
    await connectDB();
    await EventModel.create(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("event POST failed", err);
    return NextResponse.json({ ok: true, noop: true });
  }
}
