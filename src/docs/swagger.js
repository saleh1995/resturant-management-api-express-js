const j2s = require('joi-to-swagger');
const config = require('../config/config');
const { MEAL_CATEGORIES } = require('../utils/constants');
const { registerSchema, loginSchema } = require('../validations/userValidation');
const {
  createRestaurantSchema,
  updateRestaurantSchema,
} = require('../validations/restaurantValidation');
const {
  createMealSchema,
  updateMealSchema,
} = require('../validations/mealValidation');

const { swagger: RegisterInput } = j2s(registerSchema);
const { swagger: LoginInput } = j2s(loginSchema);
const { swagger: CreateRestaurantInput } = j2s(createRestaurantSchema);
const { swagger: UpdateRestaurantInput } = j2s(updateRestaurantSchema);
const { swagger: CreateMealInput } = j2s(createMealSchema);
const { swagger: UpdateMealInput } = j2s(updateMealSchema);

const bearerAuth = [{ bearerAuth: [] }];

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Restaurant Management System API',
    version: '1.0.0',
    description:
      'RESTful API backend for managing Restaurants, Meals, and Users with JWT authentication, role-based access control, and Joi-driven request validation.',
  },
  servers: [
    {
      url: `http://localhost:${config.port}`,
      description: 'Local development server',
    },
  ],
  tags: [
    { name: 'Auth', description: 'User registration, login, and profile' },
    { name: 'Restaurants', description: 'Restaurant management endpoints' },
    { name: 'Meals', description: 'Meal management and filtering endpoints' },
    { name: 'Client', description: 'Client-only discovery and search endpoints' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      RegisterInput,
      LoginInput,
      CreateRestaurantInput,
      UpdateRestaurantInput,
      CreateMealInput,
      UpdateMealInput,
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Error description' },
        },
      },
    },
  },
  paths: {
    // ==================== AUTH ROUTES ====================
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RegisterInput' },
            },
          },
        },
        responses: {
          201: { description: 'User registered successfully with JWT token' },
          400: { description: 'Validation error or email already exists' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Authenticate user and receive JWT token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginInput' },
            },
          },
        },
        responses: {
          200: { description: 'Login successful with JWT token' },
          400: { description: 'Validation error' },
          401: { description: 'Invalid credentials' },
        },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get current logged-in user profile',
        security: bearerAuth,
        responses: {
          200: { description: 'Authenticated user profile' },
          401: { description: 'Missing or invalid token' },
        },
      },
    },

    // ==================== RESTAURANT ROUTES ====================
    '/api/restaurants': {
      get: {
        tags: ['Restaurants'],
        summary: 'Get all active restaurants',
        responses: {
          200: { description: 'List of active restaurants' },
        },
      },
      post: {
        tags: ['Restaurants'],
        summary: 'Create a new restaurant (Owner / Admin)',
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateRestaurantInput' },
            },
          },
        },
        responses: {
          201: { description: 'Restaurant created successfully' },
          400: { description: 'Validation error or duplicate restaurant name' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden (requires restaurant_owner or admin)' },
        },
      },
    },
    '/api/restaurants/owner/my-restaurants': {
      get: {
        tags: ['Restaurants'],
        summary: "Get logged-in owner's restaurants (Owner / Admin)",
        security: bearerAuth,
        responses: {
          200: { description: "List of the owner's restaurants" },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden' },
        },
      },
    },
    '/api/restaurants/{id}': {
      get: {
        tags: ['Restaurants'],
        summary: 'Get single restaurant details',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Restaurant ObjectId',
          },
        ],
        responses: {
          200: { description: 'Restaurant details' },
          404: { description: 'Restaurant not found' },
        },
      },
      put: {
        tags: ['Restaurants'],
        summary: 'Update restaurant details (Owner / Admin)',
        security: bearerAuth,
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Restaurant ObjectId',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateRestaurantInput' },
            },
          },
        },
        responses: {
          200: { description: 'Restaurant updated successfully' },
          400: { description: 'Validation error' },
          401: { description: 'Unauthorized' },
          403: { description: 'Not authorized to update this restaurant' },
          404: { description: 'Restaurant not found' },
        },
      },
      delete: {
        tags: ['Restaurants'],
        summary: 'Delete restaurant and its meals (Owner / Admin)',
        security: bearerAuth,
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Restaurant ObjectId',
          },
        ],
        responses: {
          200: { description: 'Restaurant and associated meals deleted' },
          401: { description: 'Unauthorized' },
          403: { description: 'Not authorized to delete this restaurant' },
          404: { description: 'Restaurant not found' },
        },
      },
    },
    '/api/restaurants/{id}/meals': {
      get: {
        tags: ['Restaurants'],
        summary: 'Get all meals belonging to a restaurant',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Restaurant ObjectId',
          },
        ],
        responses: {
          200: { description: 'List of meals for the restaurant' },
          404: { description: 'Restaurant not found' },
        },
      },
    },

    // ==================== MEAL ROUTES ====================
    '/api/meals': {
      get: {
        tags: ['Meals'],
        summary: 'Get all meals with optional filters',
        parameters: [
          {
            name: 'category',
            in: 'query',
            schema: { type: 'string', enum: MEAL_CATEGORIES },
          },
          { name: 'restaurant', in: 'query', schema: { type: 'string' } },
          { name: 'minPrice', in: 'query', schema: { type: 'number' } },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
          { name: 'isVegetarian', in: 'query', schema: { type: 'boolean' } },
          { name: 'isVegan', in: 'query', schema: { type: 'boolean' } },
        ],
        responses: {
          200: { description: 'Filtered list of meals' },
        },
      },
      post: {
        tags: ['Meals'],
        summary: 'Create a new meal (Owner / Admin)',
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateMealInput' },
            },
          },
        },
        responses: {
          201: { description: 'Meal created successfully' },
          400: { description: 'Validation error' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden' },
          404: { description: 'Restaurant not found' },
        },
      },
    },
    '/api/meals/{id}': {
      get: {
        tags: ['Meals'],
        summary: 'Get single meal details',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Meal ObjectId',
          },
        ],
        responses: {
          200: { description: 'Meal details' },
          404: { description: 'Meal not found' },
        },
      },
      put: {
        tags: ['Meals'],
        summary: 'Update meal details (Owner / Admin)',
        security: bearerAuth,
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Meal ObjectId',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateMealInput' },
            },
          },
        },
        responses: {
          200: { description: 'Meal updated successfully' },
          400: { description: 'Validation error' },
          401: { description: 'Unauthorized' },
          403: { description: 'Not authorized to update this meal' },
          404: { description: 'Meal not found' },
        },
      },
      delete: {
        tags: ['Meals'],
        summary: 'Delete a meal (Owner / Admin)',
        security: bearerAuth,
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Meal ObjectId',
          },
        ],
        responses: {
          200: { description: 'Meal deleted successfully' },
          401: { description: 'Unauthorized' },
          403: { description: 'Not authorized to delete this meal' },
          404: { description: 'Meal not found' },
        },
      },
    },

    // ==================== CLIENT ROUTES ====================
    '/api/client/meals': {
      get: {
        tags: ['Client'],
        summary: 'Search and filter available meals (Client only)',
        security: bearerAuth,
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'category',
            in: 'query',
            schema: { type: 'string', enum: MEAL_CATEGORIES },
          },
          { name: 'restaurant', in: 'query', schema: { type: 'string' } },
          { name: 'minPrice', in: 'query', schema: { type: 'number' } },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
          { name: 'isVegetarian', in: 'query', schema: { type: 'boolean' } },
          { name: 'isVegan', in: 'query', schema: { type: 'boolean' } },
          { name: 'isGlutenFree', in: 'query', schema: { type: 'boolean' } },
          { name: 'isSpicy', in: 'query', schema: { type: 'boolean' } },
          {
            name: 'maxPreparationTime',
            in: 'query',
            schema: { type: 'number' },
          },
        ],
        responses: {
          200: { description: 'Filtered list of available meals' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden (requires client role)' },
        },
      },
    },
    '/api/client/restaurants': {
      get: {
        tags: ['Client'],
        summary: 'Search and filter active restaurants (Client only)',
        security: bearerAuth,
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'city', in: 'query', schema: { type: 'string' } },
          { name: 'cuisine', in: 'query', schema: { type: 'string' } },
          { name: 'minRating', in: 'query', schema: { type: 'number' } },
        ],
        responses: {
          200: { description: 'Filtered list of active restaurants' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden (requires client role)' },
        },
      },
    },
    '/api/client/restaurants/{id}': {
      get: {
        tags: ['Client'],
        summary: 'Get active restaurant details with its available meals (Client only)',
        security: bearerAuth,
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Restaurant ObjectId',
          },
        ],
        responses: {
          200: { description: 'Restaurant details including its meals' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden (requires client role)' },
          404: { description: 'Restaurant not found' },
        },
      },
    },
    '/api/client/categories': {
      get: {
        tags: ['Client'],
        summary: 'Get all meal categories (Client only)',
        security: bearerAuth,
        responses: {
          200: { description: 'List of meal categories' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden (requires client role)' },
        },
      },
    },
  },
};

module.exports = swaggerSpec;