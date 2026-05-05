// controller/bankControllers.js
const User = require('../model/userModels');
const Account = require('../model/accountModels');
const nibss = require('../nibssbyphonix/nibssintegrationService');

exports.onboardCustomer = async (req, res) => {
    const { idNumber, type, email, password } = req.body;

    // STEP 1: Ask NIBSS if this person is real
    const identityData = await nibss.verifyUser(idNumber, type);
    
    if (identityData.isValid) {
        // STEP 2: Save them to the Database (Model)
        const user = await User.create({ 
            fullName: identityData.fullName, 
            email, 
            password,
            isVerified: true 
        });

        // STEP 3: Requirement - Create 1 account and pre-fund with 15k
        const account = await Account.create({
            userId: user._id,
            accountNumber: "00" + Math.floor(Math.random() * 100000000),
            balance: 15000
        });

        res.status(201).json({ message: "Success", account });
    } else {
        res.status(400).json({ message: "Verification Failed" });
    }
};