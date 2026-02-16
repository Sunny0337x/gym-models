import mongoose , {Schema} from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 10,
      max: 80,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    address: {
      type: String,
      trim: true,
    },

    membershipPlan: {
      ref: "Plan",
      required: true,
    },

    trainer: {
      ref: "Trainer",
    },

    joinDate: {
      type: Date,
      default: Date.now,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "overdue"],
      default: "pending",
    },

    totalPaid: {
      type: Number,
      default: 0,
    },

    medicalConditions: {
      type: String,
      default: "",
    },

    emergencyContact: {
      name: String,
      phone: String,
    },

    attendanceCount: {
      type: Number,
      default: 0,
    },

    profileImage: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
   BodyReport : {
        type: Number
    },
    height:{
        type: Number,
    },
    weight:{
        type: Number,
    }
  },
  { timestamps: true }
);

export const user = mongoose.model("User", userSchema);
