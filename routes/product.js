var express = require("express");
var router = express.Router();
const { productController } = require("../controller");
const validation = require("../middleware/validate");
const {
  getProductsDetailSchema,
  editProductsDetailSchema,
} = require("../validation/validation");

/* GET users listing. */
router.post(
  "/getProductsDetailById",
  validation(getProductsDetailSchema),
  productController?.getProductsDetailById
);
router.post(
  "/updateProductDetailsById",
  validation(editProductsDetailSchema),
  productController?.updateProductDetailsById
);

module.exports = router;
