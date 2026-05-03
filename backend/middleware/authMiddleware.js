const jwt = require("jsonwebtoken");

// Verify token (login check)
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) return res.json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, "secret");
    req.user = decoded; // store user data
    next();
  } catch (err) {
    res.json({ message: "Invalid token" });
  }
};

// Check admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.json({ message: "Only admin allowed" });
  }
  next();
};

module.exports = { verifyToken, isAdmin };