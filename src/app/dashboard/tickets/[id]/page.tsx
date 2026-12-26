
import { notFound } from "next/navigation";
import {
  mockTickets,
} from "@/lib/mock-tickets";
import TicketDetailsClient from "@/components/tickets/ticket-details-client";

export default async function TicketDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const ticket = mockTickets.find((item) => item.id === id);

  if (!ticket) {
    notFound();
  }

  return <TicketDetailsClient initialTicket={ticket} />;
}
