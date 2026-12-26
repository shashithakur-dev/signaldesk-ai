
import mongoose, { Schema, type Model } from "mongoose";

export interface ITicket {
  ticketNumber: string;
  subject: string;
  description: string;
  customerName: string;
  customerEmail: string;
  status: "open" | "in_progress" | "pending" | "resolved";
  priority: "low" | "medium" | "high" | "urgent";
  sentiment: "positive" | "neutral" | "negative";
  category: string;
  assignedTo?: string;
  aiSummary?: string;
  suggestedReply?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema<ITicket>(
  {
    ticketNumber: { type: String, required: true, unique: true, index: true },
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true, lowercase: true },
    status: {
      type: String,
      enum: ["open", "in_progress", "pending", "resolved"],
      default: "open",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    sentiment: {
      type: String,
      enum: ["positive", "neutral", "negative"],
      default: "neutral",
    },
    category: { type: String, default: "General" },
    assignedTo: String,
    aiSummary: String,
    suggestedReply: String,
  },
  { timestamps: true }
);

TicketSchema.index({ createdAt: -1 });
TicketSchema.index({ status: 1, priority: 1 });

const Ticket: Model<ITicket> =
  mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", TicketSchema);

export default Ticket;
