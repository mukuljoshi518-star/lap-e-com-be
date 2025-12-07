var express = require("express");
var router = express.Router();
const { userController } = require("../controller");
const validation = require("../middleware/validate");

const {
  getUserDetailsSchema,
  editUserDetailsSchema,
} = require("../validation/validation");

/* GET users listing. */
router.post(
  "/getUserDetailsById",
  validation(getUserDetailsSchema),
  userController?.getUserDetailsById
);
router.post(
  "/editUserDetailsById",
  validation(editUserDetailsSchema),
  userController?.editUserDetailsById
);

module.exports = router;
