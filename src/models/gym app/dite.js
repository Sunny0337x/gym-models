import mongoose, {Schema} from"mongoose";

const mealSchema = new mongoose.Schema({
  mealName: {
    type: String, // Breakfast, Lunch, Dinner, Snack
    required: true,
  },
  items: [
    {
      foodName: String,
      quantity: String, // e.g., 100g, 2 eggs
      calories: Number,
      protein: Number,
      carbs: Number,
      fats: Number,
    },
  ],
});

const dietPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    goal: {
      type: String,
      enum: ["weight_loss", "muscle_gain", "maintenance"],
      required: true,
    },

    totalCalories: {
      type: Number,
      required: true,
    },

    totalProtein: {
      type: Number,
      default: 0,
    },

    totalCarbs: {
      type: Number,
      default: 0,
    },

    totalFats: {
      type: Number,
      default: 0,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },

    endDate: {
      type: Date,
    },

    notes: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const dite = mongoose.model("DietPlan", dietPlanSchema);
