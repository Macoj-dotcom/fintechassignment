// controllers/transferController.js
async function handleTransfer(req, res) {
  try {
    return res.status(200).json({
      message: "Transfer successful",
      data: req.transfer,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = { handleTransfer };