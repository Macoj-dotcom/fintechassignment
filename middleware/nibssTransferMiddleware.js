// middlewares/nibssTransferMiddleware.js
const axios = require("axios");
const { transferSchema } = require("../validators/transferValidator");

const client = axios.create({
  baseURL: process.env.NIBSS_BASE_URL,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${process.env.NIBSS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

const nibssTransferMiddleware = async (req, res, next) => {
  try {
    // 1. Validate input
    const parsed = transferSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.errors[0].message,
      });
    }

    const { from, to, amount } = parsed.data;

    // 2. Prevent self-transfer
    if (from === to) {
      return res.status(400).json({
        message: "Cannot transfer to the same account",
      });
    }

    // 3. Call NIBSS transfer API
    const response = await client.post("/api/transfer", {
      from,
      to,
      amount,
    });

    const data = response.data;

    // 4. Validate response
    if (!data || data.status !== "success") {
      return res.status(400).json({
        message: "Transfer failed",
        data,
      });
    }

    // 5. Attach result
    req.transfer = {
      reference: data.reference,
      raw: data,
    };

    next();
  } catch (error) {
    if (error.code === "ECONNABORTED") {
      return res.status(504).json({
        message: "Transfer service timeout",
      });
    }

    return res.status(500).json({
      message:
        error.response?.data?.message ||
        "Error processing transfer",
    });
  }
};

module.exports = nibssTransferMiddleware;