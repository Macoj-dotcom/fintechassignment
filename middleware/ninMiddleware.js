// middlewares/nibssNinMiddleware.js
const axios = require("axios");

const client = axios.create({
  baseURL: process.env.NIBSS_BASE_URL,
  timeout: 8000,
  headers: {
    Authorization: `Bearer ${process.env.NIBSS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

const nibssNinMiddleware = async (req, res, next) => {
  try {
    const { nin, firstName, lastName, dob } = req.body;

    // Basic validation (keep it minimal or plug into Zod if you already use it)
    if (!nin || !firstName || !lastName || !dob) {
      return res.status(400).json({
        message: "nin, firstName, lastName, dob are required",
      });
    }

    if (nin.length !== 11) {
      return res.status(400).json({
        message: "NIN must be 11 digits",
      });
    }

    // Call NIBSS NIN endpoint
    const response = await client.post("/api/insertNin", {
      nin,
      firstName,
      lastName,
      dob,
    });

    const data = response.data;

    // Strict check
    if (!data || data.status !== "success") {
      return res.status(400).json({
        message: "NIN insertion failed",
        data,
      });
    }

    // Attach to request
    req.ninData = {
      nin,
      raw: data,
    };

    next();
  } catch (error) {
    if (error.code === "ECONNABORTED") {
      return res.status(504).json({
        message: "NIBSS NIN service timeout",
      });
    }

    return res.status(500).json({
      message:
        error.response?.data?.message ||
        "Error inserting NIN",
    });
  }
};

module.exports = nibssNinMiddleware;