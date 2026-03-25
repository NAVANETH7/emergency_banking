const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Get wallet balances
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('standardWallet emergencyWallet');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Add funds (mock)
router.post('/add', auth, async (req, res) => {
    try {
        const { amount, walletType } = req.body;
        const user = await User.findById(req.user.id);
        if (walletType === 'emergency') {
            user.emergencyWallet += amount;
        } else {
            user.standardWallet += amount;
        }
        await user.save();
        
        const tx = new Transaction({ user: req.user.id, amount, type: 'standard', direction: 'credit', recipient: 'self account' });
        await tx.save();
        
        res.json({ standardWallet: user.standardWallet, emergencyWallet: user.emergencyWallet });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get transactions
router.get('/transactions', auth, async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
        res.json(transactions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
