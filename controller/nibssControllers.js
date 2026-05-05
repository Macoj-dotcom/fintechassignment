// Inside Transaction Controller
exports.getHistory = async (req, res) => {
    // Strict isolation: User can ONLY see transactions where their ID is attached
    const history = await Transaction.find({ userId: req.user.id });
    res.status(200).json(history);