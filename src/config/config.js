const dotenv = require('dotenv');

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_db',
  jwtSecret: process.env.JWT_SECRET || '123456',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
};

module.exports = config;