const Joi = require('joi');

exports.validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    next();
};

exports.schemas = {
    register: Joi.object({
        name: Joi.string().min(3).required(),
        email: Joi.string().email().required(),
        phone: Joi.string().min(10).required(),
        role: Joi.string().valid('Admin', 'Librarian', 'Member').optional() // Optional because it defaults to Member
    }),
    login: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }),
    book: Joi.object({
        title: Joi.string().required(),
        author: Joi.string().required(),
        isbn: Joi.string().required(),
        quantity: Joi.number().integer().min(1).required()
    })
};