
import { NextResponse } from "next/server";

const mockStats = {
  totalTickets: 248,
  openTickets: 42,
  inProgressTickets: 68,
  pendingTickets: 31,
  resolvedTickets: 107,
  totalCustomers: 156,
  priorityBreakdown: [
    { _id: "urgent", count: 18 },
    { _id: "high", count: 65 },
    { _id: "medium", count: 112 },
    { _id: "low", count: 53 },
  ],
  recentTickets: [],
};

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockStats,
    source: "mock",
  });
}
