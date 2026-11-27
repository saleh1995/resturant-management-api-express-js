const Meal = require('../models/Meal');
const Restaurant = require('../models/Restaurant');
const { MEAL_CATEGORIES } = require('../utils/constants');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getClientMeals = async (req, res, next) => {
  try {
    const {
      search,
      category,
      restaurant,
      minPrice,
      maxPrice,
      isVegetarian,
      isVegan,
      isGlutenFree,
      isSpicy,
      maxPreparationTime,
    } = req.query;

    const filter = { isAvailable: true };

    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [
        { name: regex },
        { description: regex },
        { ingredients: regex },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (restaurant) {
      filter.restaurant = restaurant;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
    }

    if (isVegetarian !== undefined) {
      filter.isVegetarian = isVegetarian === 'true';
    }

    if (isVegan !== undefined) {
      filter.isVegan = isVegan === 'true';
    }

    if (isGlutenFree !== undefined) {
      filter.isGlutenFree = isGlutenFree === 'true';
    }

    if (isSpicy !== undefined) {
      filter.isSpicy = isSpicy === 'true';
    }

    if (maxPreparationTime !== undefined) {
      filter.preparationTime = { $lte: Number(maxPreparationTime) };
    }

    const meals = await Meal.find(filter).populate(
      'restaurant',
      'name address cuisine rating'
    );

    res.status(200).json({
      success: true,
      count: meals.length,
      data: meals,
    });
  } catch (error) {
    next(error);
  }
};


const getClientRestaurants = async (req, res, next) => {
  try {
    const { search, city, cuisine, minRating } = req.query;

    const filter = { isActive: true };

    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [
        { name: regex },
        { description: regex },
        { cuisine: regex },
      ];
    }

    if (city) {
      filter['address.city'] = new RegExp(escapeRegex(city), 'i');
    }

    if (cuisine) {
      filter.cuisine = new RegExp(escapeRegex(cuisine), 'i');
    }

    if (minRating !== undefined) {
      filter.rating = { $gte: Number(minRating) };
    }

    const restaurants = await Restaurant.find(filter);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
};


const getClientRestaurantWithMeals = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    const meals = await Meal.find({
      restaurant: restaurant._id,
      isAvailable: true,
    });

    res.status(200).json({
      success: true,
      data: {
        ...restaurant.toObject(),
        meals,
      },
    });
  } catch (error) {
    next(error);
  }
};


const getMealCategories = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      count: MEAL_CATEGORIES.length,
      data: MEAL_CATEGORIES,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getClientMeals,
  getClientRestaurants,
  getClientRestaurantWithMeals,
  getMealCategories,
};