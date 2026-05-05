// models/Transaction.js
const transactionSchema = new mongoose.Schema({
    senderAccount: String,
    receiverAccount: String,
    amount: Number,
    type: { type: String, enum: ['INTRA', 'INTER'] },
    status: { type: String, default: 'PENDING' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // For Privacy
});