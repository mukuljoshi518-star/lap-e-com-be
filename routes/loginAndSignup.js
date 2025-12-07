var express = require("express");
const { loginAndSignupController } = require("../controller");
var router = express.Router();
const validation = require("../middleware/validate");
const { login, signup } = require("../validation/validation");

router.post("/login", validation(login), loginAndSignupController?.login);
router.post("/signup", validation(signup), loginAndSignupController?.signup);

module.exports = router;
