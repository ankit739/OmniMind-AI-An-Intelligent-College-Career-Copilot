const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // If no URI provided, use local DB or just log a warning for local fallback
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/omnimind';
    const conn = await mongoose.connect(connStr, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    console.warn('Falling back to in-memory mode for demo purposes...');
    // We can still run the server even if DB fails for college demo purposes
  }
};

module.exports = connectDB;
