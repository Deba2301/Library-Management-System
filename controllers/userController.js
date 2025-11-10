const { User } = require('../models');
const { sendEmail, generatePassword } = require('../utils/helpers');
const bcrypt = require('bcryptjs');

// Admin: Approve user and send password
exports.approveUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        if (user.isApproved) return res.status(400).json({ error: 'User already approved' });

        // Regenerate a fresh password upon approval to ensure it's current and secure
        const rawPassword = generatePassword(user.name, user.email, user.phone);
        user.password = await bcrypt.hash(rawPassword, 10);
        user.isApproved = true;
        await user.save();

        // Send password via email
        await sendEmail(user.email, 'LMS Account Approved', `Your account is approved. Role: ${user.role}. Password: ${rawPassword}`);

        res.json({ message: `User ${user.name} approved and password emailed.` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllUsers = async (req, res) => {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
};