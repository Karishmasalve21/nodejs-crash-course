const { LEGAL_TCP_SOCKET_OPTIONS } = require("mongodb");
const Product = require("../model/product");
const getAllProducts = async (req, res) => {
  const { company, name, feature, sort, select } = req.query;
  const reqQueryObject = {};

  if (company) {
    reqQueryObject.company = company;
  }
  if (name) {
    reqQueryObject.name = { $regex: name, $options: "i" };
  }

  if (feature) {
    reqQueryObject.featured = feature;
  }
  let dataResult = Product.find(reqQueryObject);
  if (sort) {
    const sortFix = sort.replace(" ", " ");
    dataResult = dataResult.sort(sortFix);
  }

  if (select) {
    const sortFix = select.split(",").join(" ");
    dataResult = dataResult.select(sortFix);
  }
  //   pagination
  const page = Number(req.query.page) || 1;
  limit = Number(req.query.limit) || 3;
  let skip = (page - 1) * limit;
  dataResult = dataResult.skip(skip).limit(limit);

  console.log("reqQueryObject", reqQueryObject);
  //   sort data
  //   const data = await dataResult.sort(sort);
  const data = await dataResult;
  res.status(200).json({ data, nbHits: data.length });
};

const getAllPRoductTesting = async (req, res) => {
  const data = await Product.find({});
  res.status(200).json(data);
};

module.exports = { getAllProducts, getAllPRoductTesting };
