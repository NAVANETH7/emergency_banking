const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['standard', 'emergency'], required: true },
    direction: { type: String, enum: ['credit', 'debit'], required: true },
    recipient: { type: String },
    status: { type: String, enum: ['completed', 'failed', 'pending'], default: 'completed' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
