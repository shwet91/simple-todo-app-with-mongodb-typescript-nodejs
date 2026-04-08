import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const mongoUri = process.env.DB_URL || process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "MongoDB connection string missing. Set DB_URL or MONGODB_URI.",
    );
  }

  await mongoose.connect(mongoUri);
  console.log("Mongo connected");
};
