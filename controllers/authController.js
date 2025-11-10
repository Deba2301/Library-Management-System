const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { generatePassword, sendEmail } = require('../utils/helpers');

exports.register = async (req, res) => {
    try {
        const { name, email, phone, role } = req.body;
        // Check if exists
        if (await User.findOne({ where: { email } })) 
            return res.status(400).json({ error: 'Email already registered.' });

        // 1. Generate Password based on requirements
        const rawPassword = generatePassword(name, email, phone);
        console.log("🔑🔑🔑 SECRET PASSWORD FOR " + email + ":", rawPassword);
        const hashedPassword = await bcrypt.hash(rawPassword, 10);

        // 2. Create User (Not approved yet)
        // NOTE: First user should be auto-approved as Admin for bootstrapping, 
        // but following strict rules: all require approval.
        // You might need to manually approve the first admin in DB.
        const user = await User.create({
            name, email, phone, role: role || 'Member', password: hashedPassword, isApproved: false
        });

        // 3. (Optional) Email them saying they are waiting for approval
        // We will email the ACTUAL password only after approval for security.
        
        res.status(201).json({ message: 'Registration successful. Wait for admin approval.' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ error: 'Invalid email or password.' });

        if (!user.isApproved) return res.status(403).json({ error: 'Account not approved yet.' });

        const validPass = await bcrypt.compare(password, user.password);
        if (!validPass) return res.status(400).json({ error: 'Invalid email or password.' });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};