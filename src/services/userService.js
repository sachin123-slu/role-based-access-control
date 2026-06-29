const User = require("../models/user.model");
const OTP = require("../models/otp.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/email.service");

async function registerUser({ name, email, password }) {
  email = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email });

  if (existingUser && existingUser.isVerified) {
    throw new Error("Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  let user;
  if (existingUser) {
    existingUser.name = name.trim();
    existingUser.password = hashedPassword;
    user = await existingUser.save();
  } else {
    user = await User.create({
      name: name.trim(),
      email,
      password: hashedPassword,
      isVerified: false,
    });
  }

  const otpCode = generateOTP();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await OTP.findOneAndUpdate(
    { email },
    { otp: otpCode, expiresAt },
    { upsert: true, returnDocument: 'after' }
  );

  await sendEmail(
    email,
    "Verify your email",
    `<p>Your OTP for email verification is: <b>${otpCode}</b></p><p>This OTP is valid for 5 minutes.</p>`
  );

  return { message: "OTP sent to email" };
}

async function verifyUserOtp({ email, otp }) {
  email = email.trim().toLowerCase();

  const otpRecord = await OTP.findOne({ email });
  const user = await User.findOne({ email });

  if (!otpRecord || !user || otpRecord.expiresAt < new Date() || otpRecord.otp !== otp.toString()) {
    throw new Error("Invalid or expired OTP");
  }

  user.isVerified = true;
  await user.save();
  await OTP.deleteOne({ _id: otpRecord._id });

  const token = generateToken(user._id, user.role);

  await sendEmail(email,
    "Registration successful",
    `<p>You have registered successfully.</p>`);

  return { message: "Registration successful", token };
}

async function loginUser({ email, password }) {
  email = email.trim().toLowerCase();

  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Password is incorrect");

  if (!user.isVerified) throw new Error("Please verify your account first");

  const token = generateToken(user._id, user.role);
  return { message: "Login successful", token };
}

module.exports = { registerUser, verifyUserOtp, loginUser };
