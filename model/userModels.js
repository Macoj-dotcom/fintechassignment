// models/User.js
const userSchema = new mongoose.Schema({
    fullName: String,
    email: { type: String, unique: true },
    isVerified: { type: Boolean, default: false },
    bvnOrNin: String,
    account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account' }
});



