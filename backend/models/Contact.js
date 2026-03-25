const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    relation: { type: String },
});

module.exports = mongoose.model('Contact', ContactSchema);
