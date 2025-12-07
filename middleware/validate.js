module.exports = (schema) => {
  return (req, res, next) => {
    // const data = req.method === "GET" ? req.query : req.body;
    const data = req.body;
    const { error } = schema.validate(data, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        error: error.details.map((item) => item?.message),
      });
    }
    next();
  };
};
