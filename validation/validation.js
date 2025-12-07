const Joi = require("joi");

exports.login = Joi.object({
  userName: Joi.string().required(),
  userPassword: Joi.string().required(),
});

exports.signup = Joi.object({
  userName: Joi.string().required(),
  userPassword: Joi.string().required(),
  userContact: Joi.string().required(),
  userGender: Joi.string().required(),
  userEmail: Joi.string().required(),
  userAddress: Joi.string().required(),
});

exports.getUserDetailsSchema = Joi.object({
  userId: Joi.string().required(),
});

exports.editUserDetailsSchema = Joi.object({
  userId: Joi.string().required(),
  name: Joi.string().min(3).max(50),
  email: Joi.string().email(),
});

exports.getProductsDetailSchema = Joi.object({
  prductId: Joi.string().required(),
});

exports.editProductsDetailSchema = Joi.object({
  prductId: Joi.string().required(),
  prductName: Joi.string().min(3).max(50),
});
