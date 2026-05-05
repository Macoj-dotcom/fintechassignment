// middlewares/transferLimiter.js
const rateLimit = require("express-rate-limit");

const transferRatelimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5, // only 5 transfers per 10 mins
  message: "Too many transfer attempts. Try later.",
});

module.exports = { transferLimiter };