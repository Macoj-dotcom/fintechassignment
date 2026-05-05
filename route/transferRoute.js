// routes/transferRoute.js
const express = require("express");

const nibssTransferMiddleware = require("../middlewares/nibssTransferMiddleware");
const idempotencyMiddleware = require("../middlewares/idempotency");
const { transferLimiter } = require("../middlewares/transferLimiter");
const { handleTransfer } = require("../controllers/transferController");

const router = express.Router();

router.post(
  "/transfer",
  transferLimiter,
  idempotencyMiddleware,
  nibssTransferMiddleware,
  handleTransfer
);

module.exports = router;