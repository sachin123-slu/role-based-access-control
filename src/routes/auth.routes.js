const express = require("express");

const router = express.Router();

const { register, verifyOtp, login } = require("../controller/auth.controller");
const { validateRegister, validateVerifyOtp, validateLogin } = require("../middlewares/validation.middleware");

router.post("/register", validateRegister, register);
router.post("/verify-otp", validateVerifyOtp, verifyOtp);
router.post("/login", validateLogin, login);

module.exports = router;