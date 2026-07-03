import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI environment variable is missing. Please set it in your environment configurations.");
    }
    const connection = await mongoose.connect(process.env.MONGO_URI);

    logger.info(
      `MongoDB Connected : ${connection.connection.host}`
    );
  } catch (error) {
    logger.error(`MongoDB Connection Failed : ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;