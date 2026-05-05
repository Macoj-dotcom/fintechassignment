// models/Account.js
const accountSchema = new mongoose.Schema({
    accountNumber: { type: String, unique: true },
    balance: { type: Number, default: 15000 }, // Pre-funded requirement
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});