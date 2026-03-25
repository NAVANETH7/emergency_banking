const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Claim = require('../models/Claim');

// Submit claim
router.post('/', auth, async (req, res) => {
    try {
        const { location, description } = req.body;
        const newClaim = new Claim({
            user: req.user.id,
            location,
            description
        });
        const claim = await newClaim.save();
        res.json(claim);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get claims
router.get('/', auth, async (req, res) => {
    try {
        const claims = await Claim.find({ user: req.user.id }).sort({ timeOfIncident: -1 });
        res.json(claims);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
