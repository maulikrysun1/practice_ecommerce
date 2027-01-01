
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MongoDB connection string is missing!");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  if (cached.conn) {
    console.log("Using existing MongoDB connection");
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("Connecting to MongoDB Atlas...");

    cached.promise = mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
});
  }

  try {
    cached.conn = await cached.promise;
    console.log("MongoDB connected successfully!");

    return cached.conn;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    cached.promise = null;
    cached.conn = null;
    throw error;
  }
}

export default connectDB;
