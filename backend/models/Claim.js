const mongoose = require('mongoose');

const ClaimSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    location: { type: String, required: true },
    timeOfIncident: { type: Date, default: Date.now },
    description: { type: String },
    status: { type: String, enum: ['initiated', 'processing', 'approved'], default: 'initiated' }
});

module.exports = mongoose.model('Claim', ClaimSchema);
