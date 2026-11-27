const USER_ROLES = {
  ADMIN: 'admin',
  RESTAURANT_OWNER: 'restaurant_owner',
  CLIENT: 'client',
};

const MEAL_CATEGORIES = [
  'appetizer',
  'main course',
  'dessert',
  'beverage',
  'side dish',
];

const SECURITY = {
  BCRYPT_SALT_ROUNDS: 10,
  RATE_LIMIT_WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: 100,
};

const DEFAULTS = {
  RESTAURANT_IMAGE: 'default-restaurant.jpg',
  MEAL_IMAGE: 'default-meal.jpg',
};

module.exports = {
  USER_ROLES,
  MEAL_CATEGORIES,
  SECURITY,
  DEFAULTS,
};