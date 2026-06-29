const jwt = require("jsonwebtoken");

const generateToken = (userId, role = "user") => {
  return jwt.sign(
    {
      id: userId,
      role: role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "5m",
    }
  );
};

module.exports = generateToken;