export type TicketStatus =
  | "open"
  | "in_progress"
  | "pending"
  | "resolved";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export type Ticket = {
  id: string;
  subject: string;
  description: string;
  customer: string;
  email: string;
  company: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  sentiment: "positive" | "neutral" | "negative";
  createdAt: string;
  updatedAt: string;
  assignedTo: string;
  messages: {
    id: number;
    sender: string;
    role: "customer" | "agent";
    message: string;
    time: string;
  }[];
};

export const mockTickets: Ticket[] = [
  {
    id: "TKT-2026-001",
    subject: "Unable to access my account",
    description: "I am unable to log in after resetting my password.",
    customer: "Olivia Martin",
    email: "olivia@example.com",
    company: "Acme Inc.",
    status: "open",
    priority: "urgent",
    category: "Account Access",
    sentiment: "negative",
    createdAt: "2026-12-26T09:30:00",
    updatedAt: "2026-12-26T10:15:00",
    assignedTo: "Shashi Thakur",
    messages: [
      {
        id: 1,
        sender: "Olivia Martin",
        role: "customer",
        message:
          "Hi, I reset my password but I still cannot access my account. It keeps showing an invalid credentials error.",
        time: "09:30 AM",
      },
      {
        id: 2,
        sender: "Shashi Thakur",
        role: "agent",
        message:
          "Hi Olivia, sorry you're experiencing this issue. I'll investigate your account access and get back to you shortly.",
        time: "10:15 AM",
      },
    ],
  },
  {
    id: "TKT-2026-002",
    subject: "Payment charged twice",
    description: "Customer reports a duplicate payment.",
    customer: "James Wilson",
    email: "james@example.com",
    company: "Bright Labs",
    status: "in_progress",
    priority: "high",
    category: "Billing",
    sentiment: "negative",
    createdAt: "2026-12-25T11:20:00",
    updatedAt: "2026-12-26T08:45:00",
    assignedTo: "Alex Morgan",
    messages: [
      {
        id: 1,
        sender: "James Wilson",
        role: "customer",
        message: "I noticed two charges for the same subscription. Can you check this?",
        time: "11:20 AM",
      },
      {
        id: 2,
        sender: "Alex Morgan",
        role: "agent",
        message: "I've received your request and am checking the payment records.",
        time: "08:45 AM",
      },
    ],
  },
  {
    id: "TKT-2026-003",
    subject: "Feature request: Export reports",
    description: "Customer wants PDF and CSV export options.",
    customer: "Sophia Chen",
    email: "sophia@example.com",
    company: "NovaTech",
    status: "pending",
    priority: "medium",
    category: "Feature Request",
    sentiment: "positive",
    createdAt: "2026-12-24T14:10:00",
    updatedAt: "2026-12-25T12:30:00",
    assignedTo: "Shashi Thakur",
    messages: [
      {
        id: 1,
        sender: "Sophia Chen",
        role: "customer",
        message: "It would be great if we could export analytics reports in PDF and CSV formats.",
        time: "02:10 PM",
      },
    ],
  },
  {
    id: "TKT-2026-004",
    subject: "Dashboard loading very slowly",
    description: "Dashboard takes too long to load.",
    customer: "Noah Williams",
    email: "noah@example.com",
    company: "Pixel Studio",
    status: "open",
    priority: "high",
    category: "Technical Issue",
    sentiment: "negative",
    createdAt: "2026-12-23T09:00:00",
    updatedAt: "2026-12-24T16:20:00",
    assignedTo: "Alex Morgan",
    messages: [
      {
        id: 1,
        sender: "Noah Williams",
        role: "customer",
        message: "The dashboard has become extremely slow over the last few days.",
        time: "09:00 AM",
      },
    ],
  },
  {
    id: "TKT-2026-005",
    subject: "Thank you for the quick support",
    description: "Customer appreciated the support team's response.",
    customer: "Emma Davis",
    email: "emma@example.com",
    company: "CloudNine",
    status: "resolved",
    priority: "low",
    category: "General",
    sentiment: "positive",
    createdAt: "2026-12-22T10:30:00",
    updatedAt: "2026-12-23T11:00:00",
    assignedTo: "Shashi Thakur",
    messages: [
      {
        id: 1,
        sender: "Emma Davis",
        role: "customer",
        message: "Thanks for helping me resolve the issue. Everything is working perfectly now!",
        time: "10:30 AM",
      },
    ],
  },
  {
    id: "TKT-2026-006",
    subject: "Integration not syncing data",
    description: "Third-party integration is not syncing recent records.",
    customer: "Liam Brown",
    email: "liam@example.com",
    company: "Vertex Systems",
    status: "in_progress",
    priority: "urgent",
    category: "Integration",
    sentiment: "negative",
    createdAt: "2026-12-21T08:15:00",
    updatedAt: "2026-12-26T09:10:00",
    assignedTo: "Alex Morgan",
    messages: [
      {
        id: 1,
        sender: "Liam Brown",
        role: "customer",
        message: "Our integration has stopped syncing new records. Please investigate urgently.",
        time: "08:15 AM",
      },
    ],
  },
];

export const statusLabels: Record<TicketStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  pending: "Pending",
  resolved: "Resolved",
};

export const priorityLabels: Record<TicketPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};