const express = require('express');
const app = express();
const path = require('path');
const dotenv = require('dotenv');
const cors=require('cors')

// Load environment variables first
dotenv.config({ path: path.join(__dirname, "config", "config.env") });

// Then import database connection and other modules
const connectDatabase = require('./config/connectDataBase');

// Connect to MongoDB
connectDatabase();

// Import routes
const products = require('./Routes/Products');
const orders = require('./Routes/Order');

// Use middlewares
app.use(express.json())
app.use(cors())


app.use('/api/v1', products);
app.use('/api/v1', orders);

const PORT = process.env.PORT || 5000;
const MODE = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} in ${MODE} mode`);
});
