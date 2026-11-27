const mongoose = require('mongoose');
const { MEAL_CATEGORIES, DEFAULTS } = require('../utils/constants');

const mealSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Meal name is required'],
      trim: true,
      maxlength: [100, 'Meal name cannot exceed 100 characters'],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      enum: MEAL_CATEGORIES,
      required: [true, 'Category is required'],
    },
    ingredients: {
      type: [String],
      required: [true, 'Ingredients are required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one ingredient must be provided',
      },
    },
    calories: {
      type: Number,
      min: [0, 'Calories cannot be negative'],
    },
    isVegetarian: {
      type: Boolean,
      default: false,
    },
    isVegan: {
      type: Boolean,
      default: false,
    },
    isGlutenFree: {
      type: Boolean,
      default: false,
    },
    isSpicy: {
      type: Boolean,
      default: false,
    },
    preparationTime: {
      type: Number,
      required: [true, 'Preparation time is required'],
      min: [0, 'Preparation time cannot be negative'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
      default: DEFAULTS.MEAL_IMAGE,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes required by schema design
mealSchema.index({ restaurant: 1 });
mealSchema.index({ category: 1 });
mealSchema.index({ restaurant: 1, category: 1 });

module.exports = mongoose.model('Meal', mealSchema);