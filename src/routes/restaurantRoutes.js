const express = require('express');
const {
  getAllRestaurants,
  getRestaurantById,
  getRestaurantMeals,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getMyRestaurants,
} = require('../controllers/restaurantController');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validation');
const {
  createRestaurantSchema,
  updateRestaurantSchema,
} = require('../validations/restaurantValidation');
const { USER_ROLES } = require('../utils/constants');

const router = express.Router();

const ownerOrAdmin = [USER_ROLES.RESTAURANT_OWNER, USER_ROLES.ADMIN];

router.get('/', getAllRestaurants);

router.get(
  '/owner/my-restaurants',
  protect,
  authorize(...ownerOrAdmin),
  getMyRestaurants
);

router.get('/:id', getRestaurantById);
router.get('/:id/meals', getRestaurantMeals);

router.post(
  '/',
  protect,
  authorize(...ownerOrAdmin),
  validate(createRestaurantSchema),
  createRestaurant
);

router.put(
  '/:id',
  protect,
  authorize(...ownerOrAdmin),
  validate(updateRestaurantSchema),
  updateRestaurant
);

router.delete(
  '/:id',
  protect,
  authorize(...ownerOrAdmin),
  deleteRestaurant
);

module.exports = router;