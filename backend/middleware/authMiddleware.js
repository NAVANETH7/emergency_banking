module.exports = function (req, res, next) {
    if (process.env.DEFAULT_USER_ID) {
        req.user = { id: process.env.DEFAULT_USER_ID };
    } else {
        // Fallback robust fake ID to prevent crashes during immediate reload race conditions
        req.user = { id: '64e3b1f1a54a321d23456789' };
    }
    next();
};
