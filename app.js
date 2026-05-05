const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const accountRoutes = require('./routes/accountRoutes');

const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bank', accountRoutes);

mongoose.connect(process.env.DB_URI).then(() => {
    app.listen(process.env.PORT, () => console.log('Bank Server Running'));
});