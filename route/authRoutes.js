// routes/authRoutes.js
const express = require("express");
const { registerUser } = require("../controller/authControllers");

const router = express.Router();

router.post("/register", registerUser);

module.exports = router;

// routes/authRoutes.js
const express = require("express");

const ninMiddleware = require("../middleware/ninMiddleware");
const nibssTransferMiddleware = require("../middleware/nibssTransferMiddleware"); // BVN
const { registerUser } = require("../controllers/authController");

const router = express.Router();

router.post(
  "/register",
  nibssNinMiddleware,   // ✅ NIN first
  nibssMiddleware,      // ✅ then BVN
  registerUser
);

module.exports = router;