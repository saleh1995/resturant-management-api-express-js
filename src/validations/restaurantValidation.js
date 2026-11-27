const Joi = require('joi');

const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

const dayHoursSchema = Joi.object({
  open: Joi.string().pattern(timePattern).required().messages({
    'string.pattern.base': 'Opening time must be in HH:MM format (00:00 - 23:59)',
  }),
  close: Joi.string().pattern(timePattern).required().messages({
    'string.pattern.base': 'Closing time must be in HH:MM format (00:00 - 23:59)',
  }),
});

const openingHoursSchema = Joi.object({
  monday: dayHoursSchema,
  tuesday: dayHoursSchema,
  wednesday: dayHoursSchema,
  thursday: dayHoursSchema,
  friday: dayHoursSchema,
  saturday: dayHoursSchema,
  sunday: dayHoursSchema,
});

const addressSchema = Joi.object({
  street: Joi.string().trim().required(),
  city: Joi.string().trim().required(),
  state: Joi.string().trim().required(),
  zipCode: Joi.string().trim().required(),
  country: Joi.string().trim().required(),
});

const contactSchema = Joi.object({
  phone: Joi.string().trim().required(),
  email: Joi.string().trim().email().required(),
});

const createRestaurantSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  description: Joi.string().trim().min(10).max(500).required(),
  cuisine: Joi.array().items(Joi.string().trim().min(1)).min(1).required(),
  address: addressSchema.required(),
  contact: contactSchema.required(),
  openingHours: openingHoursSchema.optional(),
  rating: Joi.number().min(0).max(5).optional(),
  isActive: Joi.boolean().optional(),
  image: Joi.string().trim().optional(),
});

const updateRestaurantSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  description: Joi.string().trim().min(10).max(500),
  cuisine: Joi.array().items(Joi.string().trim().min(1)).min(1),
  address: addressSchema,
  contact: contactSchema,
  openingHours: openingHoursSchema,
  rating: Joi.number().min(0).max(5),
  isActive: Joi.boolean(),
  image: Joi.string().trim(),
}).min(1);

module.exports = {
  createRestaurantSchema,
  updateRestaurantSchema,
};