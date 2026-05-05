const user = require('../model/userModels');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        
        // 1. Check if user exists
        const existinguser = await user.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'user already exists' });

        // 2. Create User (Identity verification happens in a separate step or here)
        const user = await user.create({ fullName, email, password });

        res.status(201).json({ message: 'user registered. Please proceed to BVN verification.' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });

    res.status(200).json({ token });
};

// controllers/authController.js
async function registeruser(req, res) {
  try {
    const { name, email, nin } = req.body;

    const user = {
      id: Date.now(),
      name,
      email,
      nin,
      nibssAccountId: req.nibss?.accountId,
    };

    // Save to DB here

    return res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = { registeruser };