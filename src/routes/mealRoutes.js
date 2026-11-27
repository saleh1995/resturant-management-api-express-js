const express = require('express');
const {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
} = require('../controllers/mealController');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validation');
const {
  createMealSchema,
  updateMealSchema,
} = require('../validations/mealValidation');
const { USER_ROLES } = require('../utils/constants');

const router = express.Router();

const ownerOrAdmin = [USER_ROLES.RESTAURANT_OWNER, USER_ROLES.ADMIN];

router.get('/', getAllMeals);
router.get('/:id', getMealById);

router.post(
  '/',
  protect,
  authorize(...ownerOrAdmin),
  validate(createMealSchema),
  createMeal
);

router.put(
  '/:id',
  protect,
  authorize(...ownerOrAdmin),
  validate(updateMealSchema),
  updateMeal
);

router.delete('/:id', protect, authorize(...ownerOrAdmin), deleteMeal);

module.exports = router;