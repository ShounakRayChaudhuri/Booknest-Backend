import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

// Middleware
app.use(cors());
app.use(express.json());

// Define routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

// Connect to MongoDB and start server
mongoose.connect(URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
        console.log(`🚀 Server is listening on port ${PORT}`);
    });
})
.catch((error) => {
    console.error("❌ MongoDB connection error:", error);
});
