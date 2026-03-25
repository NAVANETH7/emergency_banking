const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Contact = require('../models/Contact');

// Trigger emergency: transfer funds and notify contacts
router.post('/trigger', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const contacts = await Contact.find({ user: req.user.id });
        
        if (user.emergencyWallet <= 0) {
            return res.status(400).json({ msg: 'Emergency wallet has insufficient funds.' });
        }
        
        // Mock transfer - send all emergency funds
        const transferAmount = user.emergencyWallet;
        user.emergencyWallet = 0;
        await user.save();
        
        const tx = new Transaction({
            user: req.user.id,
            amount: transferAmount,
            type: 'emergency',
            direction: 'debit',
            recipient: contacts.length > 0 ? contacts[0].name : 'Hospital'
        });
        await tx.save();
        
        res.json({
            msg: 'Emergency workflows triggered successfully.',
            notified: contacts.map(c => c.name),
            transaction: tx
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Verify OTP (simulated)
router.post('/verify-otp', auth, async (req, res) => {
    try {
        const { otp } = req.body;
        if (otp === '1234') { // Hardcoded mock
            res.json({ msg: 'OTP Verified' });
        } else {
            res.status(400).json({ msg: 'Invalid OTP' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
