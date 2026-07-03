import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI environment variable is missing. Please set it in your environment configurations.");
    }

    // Clean URI of surrounding quotes or whitespace
    uri = uri.trim().replace(/^["']|["']$/g, "");
    
    const connection = await mongoose.connect(uri);

    logger.info(
      `MongoDB Connected : ${connection.connection.host}`
    );
  } catch (error) {
    logger.error(`MongoDB Connection Failed : ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;