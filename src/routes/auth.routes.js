const express = require("express");
const { registerUser, loginUser } = require("../controllers/auth.controller");
const protect = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route (any logged-in user)
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authenticated user",
    user: req.user,
  });
});

// Admin-only route
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin 👑",
  });
});

// Seller-only route
router.get("/seller", protect, authorizeRoles("seller"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Seller 🛒",
  });
});

// Buyer-only route
router.get("/buyer", protect, authorizeRoles("buyer"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Buyer 💰",
  });
});

module.exports = router;
