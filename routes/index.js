var express = require("express");
var router = express.Router();
const userRouter = require("./users");
const productRouter = require("./product");
const loginAndSignupRouter = require("./loginAndSignup");
const authMiddleware = require("../middleware/authMiddleware");

router.use("/auth", loginAndSignupRouter);
router.use("/users", authMiddleware, userRouter);
router.use("/product", authMiddleware, productRouter);

module.exports = router;
