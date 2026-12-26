
import mongoose, { Schema, type Model } from "mongoose";

export interface ICustomer {
  name: string;
  email: string;
  company?: string;
  totalTickets: number;
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema = new Schema<ICustomer>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    company: String,
    totalTickets: { type: Number, default: 0 },
  },
  { timestamps: true }
);

CustomerSchema.index({ createdAt: -1 });

const Customer: Model<ICustomer> =
  mongoose.models.Customer ||
  mongoose.model<ICustomer>("Customer", CustomerSchema);

export default Customer;
