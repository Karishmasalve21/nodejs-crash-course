require("dotenv").config();
const express = require("express");
const products_router = require("./routes/product");
const app = express();
const connectDB = require("./db/connect");

app.get("/", (req, res) => {
  res.send("Hello World");
});

// middleware to set router
app.use("/api/product", products_router);

const start = async () => {
  try {
    const uri = process.env.MONGODB_URL;
    await connectDB(uri);
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    console.error("Failed to connect to the database", error);
  }
};
start();
