const HTTP_STATUS = require("../utils/helper");

const getUserDetailsById = (req, res) => {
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

const editUserDetailsById = (req, res) => {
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
  getUserDetailsById,
  editUserDetailsById,
};
