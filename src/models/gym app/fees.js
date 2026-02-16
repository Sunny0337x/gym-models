import mongoose ,{Schema}from "mongoose";

const feesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    membershipPlan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Plan",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    discount: {
      type: Number,
      default: 0,
    },

    finalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "card", "net_banking"],
      required: true,
    },

    transactionId: {
      type: String,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      default: "pending",
    },

    paymentDate: {
      type: Date,
    },

    dueDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

export const fees = mongoose.model("Fees", feesSchema);
