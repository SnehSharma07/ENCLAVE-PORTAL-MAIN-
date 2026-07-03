import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    const uriType = typeof uri;
    const uriLength = uri ? uri.length : 0;
    const uriPrefix = uri ? uri.substring(0, 15) : "N/A";
    
    logger.info(`Database URI Info - Type: ${uriType}, Length: ${uriLength}, Prefix: ${uriPrefix}`);

    if (!uri) {
      throw new Error("MONGO_URI environment variable is missing. Please set it in your environment configurations.");
    }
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