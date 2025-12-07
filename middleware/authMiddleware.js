const jwt = require("jsonwebtoken");
const Users = require("../model/user");

module.exports = async (req, res, next) => {
  try {
    const token =
      req.headers["authorization"]?.split(" ")[1] ||
      req.query.token ||
      req.body.token;
    if (!token) {
      return res.status(401).json({
        message: "Access denied. Token missing.",
      });
    }
    // .
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await Users.findOne({ where: { id: decoded.userId } });
    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    if (user.token !== token) {
      return res.status(401).json({
        message: "Token mismatch — session expired or logged out",
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};
