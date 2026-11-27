const Joi = require('joi');
const { MEAL_CATEGORIES } = require('../utils/constants');

const objectIdPattern = /^[0-9a-fA-F]{24}$/;

const createMealSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  restaurant: Joi.string().pattern(objectIdPattern).required().messages({
    'string.pattern.base': 'Restaurant must be a valid MongoDB ObjectId',
  }),
  description: Joi.string().trim().min(5).max(500).required(),
  price: Joi.number().min(0).required(),
  category: Joi.string()
    .valid(...MEAL_CATEGORIES)
    .required(),
  ingredients: Joi.array().items(Joi.string().trim().min(1)).min(1).required(),
  calories: Joi.number().min(0).optional(),
  isVegetarian: Joi.boolean().optional(),
  isVegan: Joi.boolean().optional(),
  isGlutenFree: Joi.boolean().optional(),
  isSpicy: Joi.boolean().optional(),
  preparationTime: Joi.number().min(0).required(),
  isAvailable: Joi.boolean().optional(),
  image: Joi.string().trim().optional(),
});

const updateMealSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  description: Joi.string().trim().min(5).max(500),
  price: Joi.number().min(0),
  category: Joi.string().valid(...MEAL_CATEGORIES),
  ingredients: Joi.array().items(Joi.string().trim().min(1)).min(1),
  calories: Joi.number().min(0),
  isVegetarian: Joi.boolean(),
  isVegan: Joi.boolean(),
  isGlutenFree: Joi.boolean(),
  isSpicy: Joi.boolean(),
  preparationTime: Joi.number().min(0),
  isAvailable: Joi.boolean(),
  image: Joi.string().trim(),
}).min(1);

module.exports = {
  createMealSchema,
  updateMealSchema,
};