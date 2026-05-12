const jwt = require("jsonwebtoken");

const generateToken = (payload) => {
  return jwt.sign(payload, "SECRET_KEY", { expiresIn: "1h" });
};

module.exports = { generateToken };