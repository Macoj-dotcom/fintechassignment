// middlewares/idempotency.js
const requests = new Map();

const idempotencyMiddleware = (req, res, next) => {
  const key = req.headers["idempotency-key"];

  if (!key) return next();

  if (requests.has(key)) {
    return res.status(409).json({
      message: "Duplicate request detected",
    });
  }

  requests.set(key, true);

  next();
};

module.exports = idempotencyMiddleware;