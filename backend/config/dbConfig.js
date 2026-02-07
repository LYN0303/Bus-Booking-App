const mongoose = require("mongoose");

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
  throw new Error("MONGO_URL is missing in environment variables");
}

mongoose.connect(mongoUrl);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("MongoDB connection successful");
});

db.on("error", (err) => {
  console.error("MongoDB connection failed:", err.message);
});