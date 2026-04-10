const express = require("express");

const router = express.Router();
const {
  getAllPRoductTesting,
  getAllProducts,
} = require("../controllers/product");

router.route("/").get(getAllProducts);
router.route("/testing").get(getAllPRoductTesting);

module.exports = router;
