const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// DB Connection (In-Memory for portability)
const { MongoMemoryServer } = require('mongodb-memory-server');
MongoMemoryServer.create().then((mongoServer) => {
    mongoose.connect(mongoServer.getUri()).then(async () => {
        console.log('In-Memory MongoDB Connected');
        const User = require('./models/User');
        let defaultUser = await User.findOne({ email: 'default@emergefi.com' });
        if (!defaultUser) {
            defaultUser = new User({ name: 'Demo User', email: 'default@emergefi.com', password: 'nopassword', standardWallet: 1450.00, emergencyWallet: 10000.00 });
            await defaultUser.save();
        }
        process.env.DEFAULT_USER_ID = defaultUser._id.toString();
    });
}).catch(err => console.error('Memory DB Error:', err));

// Routes
// We will create these route files next
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/wallet', require('./routes/wallet'));
app.use('/api/emergency', require('./routes/emergency'));
app.use('/api/claims', require('./routes/claims'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
