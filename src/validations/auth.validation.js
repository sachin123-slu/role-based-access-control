const joi = require("joi");

const registerSchema = joi.object({
  name: joi.string().min(3).max(50).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

const verifyOtpSchema = joi.object({
  email: joi.string().email().required(),
  otp: joi.string().length(6).required(),
});

const loginSchema = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
});

const createUserSchema = joi.object({
  name: joi.string().min(3).max(50).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
  role: joi.string().valid("user", "admin").optional(),
});

const updateUserSchema = joi.object({
  name: joi.string().min(3).max(50).optional(),
  email: joi.string().email().optional(),
  role: joi.string().valid("user", "admin").optional(),
}).min(1);

module.exports = {
  registerSchema,
  verifyOtpSchema,
  loginSchema,
  createUserSchema,
  updateUserSchema,
};
