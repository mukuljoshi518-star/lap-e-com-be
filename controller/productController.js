const HTTP_STATUS = require("../utils/helper");

const getProductsDetailById = (req, res) => {
  try {
    return res.status(HTTP_STATUS?.SUCCESS).json({
      success: true,
      message: "success",
    });
  } catch (error) {
    return res.status(HTTP_STATUS?.SERVER_ERROR).json({
      success: false,
      message: error,
    });
  }
};

const updateProductDetailsById = (req, res) => {
  try {
    return res.status(HTTP_STATUS?.SUCCESS).json({
      success: true,
      message: "success",
    });
  } catch (error) {
    return res.status(HTTP_STATUS?.SERVER_ERROR).json({
      success: false,
      message: error,
    });
  }
};

module.exports = {
  getProductsDetailById,
  updateProductDetailsById,
};
