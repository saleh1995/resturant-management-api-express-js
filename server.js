const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const config = require('./src/config/config');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middlewares/errorHandler');
const swaggerSpec = require('./src/docs/swagger');
const { SECURITY } = require('./src/utils/constants');

const authRoutes = require('./src/routes/authRoutes');
const restaurantRoutes = require('./src/routes/restaurantRoutes');
const mealRoutes = require('./src/routes/mealRoutes');
const clientRoutes = require('./src/routes/clientRoutes');

const app = express();

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors());

// Rate limiting: 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: SECURITY.RATE_LIMIT_WINDOW_MS,
  limit: SECURITY.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
});
app.use('/api', limiter);

// Health check route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Restaurant Management System API is running',
  });
});

// Interactive API Documentation (Swagger UI & raw OpenAPI JSON)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(swaggerSpec);
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/client', clientRoutes);

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Centralized error handler
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(config.port, () => {
    console.log(
      `Server running in ${config.nodeEnv} mode on port ${config.port}`
    );
    console.log(
      `API Docs available at http://localhost:${config.port}/api-docs`
    );
  });
};

startServer();