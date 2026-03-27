import mongoose from "mongoose";

const MONGODB_URI = "mongodb+srv://skillx-user:NIClz2mZBtSbO5Y3@skillx-cluster.h2boo8b.mongodb.net/skillx?retryWrites=true&w=majority";

if (!MONGODB_URI) {
  throw new Error("⚠️ Please define MONGODB_URI in .env.local");
}
console.log("Connecting to MongoDB...", MONGODB_URI);

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

let cached = (globalThis as unknown as { mongoose: MongooseCache }).mongoose;

if (!cached) {
  cached = (globalThis as unknown as { mongoose: MongooseCache }).mongoose = { conn: null, promise: null };
}

export async function dbConnect(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      console.log("✅ MongoDB Connected to:", mongoose.connection.name);
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
