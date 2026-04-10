const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: [true, "Price must be provided"],
  },
  featured: {
    type: Boolean,
    required: false,
  },
  rating: {
    type: Number,
    default: 4.9,
  },
  //   createdAt: {
  //     type: Date(),
  //     default: Date().now,
  //   },
  company: {
    type: String,
    enum: {
      values: [
        "apple",
        "samsung",
        "google",
        "oneplus",
        "xiaomi",
        "sony",
        "nokia",
        "motorola",
        "lg",
        "huawei",
        "oppo",
        "realme",
        "vivo",
        "zte",
        "asus",
      ],
      message: `value is not supported`,
    },
  },
});

module.exports = mongoose.model("Product", productSchema);
