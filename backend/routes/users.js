const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');
const Contact = require('../models/Contact');

router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

router.get('/contacts', auth, async (req, res) => {
    try {
        const contacts = await Contact.find({ user: req.user.id });
        res.json(contacts);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

router.post('/contacts', auth, async (req, res) => {
    try {
        const { name, phone, relation } = req.body;
        const newContact = new Contact({ user: req.user.id, name, phone, relation });
        const contact = await newContact.save();
        res.json(contact);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
