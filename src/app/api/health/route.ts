import { NextResponse } from "next/server";
import { connectDB, isDBConfigured } from "@/lib/db";

export async function GET() {
  let db = "not_configured";
  if (isDBConfigured()) {
    try {
      await connectDB();
      db = "ok";
    } catch {
      db = "unreachable";
    }
  }
  return NextResponse.json({ status: "ok", db, time: new Date().toISOString() });
}
