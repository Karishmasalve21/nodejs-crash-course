require("dotenv").config();
const connectDB = require("./db/connect");
const Product = require("./model/product");
const productJson = require("./product.json");

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);
    await Product.create(productJson);
    console.log("Success....");
  } catch (error) {
    console.log(error);
  }
};

start();
