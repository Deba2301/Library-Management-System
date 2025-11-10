const nodemailer = require('nodemailer');

// Secure Password Generation based on requirements
exports.generatePassword = (name, email, phone) => {
    const part1 = name.slice(0, 3);
    const part2 = email.split('@')[0].slice(0, 3);
    const part3 = phone.slice(-4);
    // Simple randomization of parts
    const parts = [part1, part2, part3];
    for (let i = parts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [parts[i], parts[j]] = [parts[j], parts[i]];
    }
    return parts.join('') + Math.floor(100 + Math.random() * 900); // Add 3 random digits for extra security
};

exports.sendEmail = async (to, subject, text) => {
    // Simplified mock email if creds aren't set
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log(`[MOCK EMAIL] To: ${to} | Subject: ${subject} | Body: ${text}`);
        return;
    }

    const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE,
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });

    await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
};