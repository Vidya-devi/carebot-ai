const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    // LOGIN FREE MODE: Always inject a guest user
    req.user = {
        _id: 'guest_user_id',
        name: 'Guest User',
        email: 'guest@example.com',
        role: 'guest'
    };
    next();
};

const admin = (req, res, next) => {
    // Allow admin access for guest in this demo mode or restrict
    // For now, let's allow it so they can see all appointments if they want
    // or restrict it. The prompt says "login free".
    // Let's just allow it for simplicity or check role 'guest' and decide later.
    next();
};

module.exports = { protect, admin };
