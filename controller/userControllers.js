const nibss = require('../services/nibssService');
const Account = require('../models/Account');

exports.transferFunds = async (req, res) => {
    const { amount, recipientAccount, type } = req.body;
    const sender = await Account.findOne({ ownerId: req.user._id });

    if (sender.balance < amount) return res.status(400).send('Insufficient Funds');

    // Logic for Intra or Inter bank
    if (type === 'INTER') {
        const verify = await nibss.nameEnquiry(req.body.bankCode, recipientAccount);
        // Execute external NIBSS transfer API call here...
    }

    sender.balance -= amount;
    await sender.save();
    
    // Log Transaction for History
    await Transaction.create({ ...req.body, userId: req.user._id });
    res.send('Transfer Successful');
};