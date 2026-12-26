
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "SignalDesk AI API is healthy",
    database: "Not connected",
  });
}
