const express = require('express');
const {
  getClientMeals,
  getClientRestaurants,
  getClientRestaurantWithMeals,
  getMealCategories,
} = require('../controllers/clientController');
const { protect, authorize } = require('../middlewares/auth');
const { USER_ROLES } = require('../utils/constants');

const router = express.Router();

// All client routes require authentication and the 'client' role
router.use(protect, authorize(USER_ROLES.CLIENT));

router.get('/meals', getClientMeals);
router.get('/restaurants', getClientRestaurants);
router.get('/restaurants/:id', getClientRestaurantWithMeals);
router.get('/categories', getMealCategories);

module.exports = router;