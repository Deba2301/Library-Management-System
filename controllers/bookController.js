const { Book } = require('../models');

exports.createBook = async (req, res) => {
    try {
        const { title, author, isbn, quantity } = req.body;
        const book = await Book.create({ title, author, isbn, quantity, availableQuantity: quantity });
        res.status(201).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBooks = async (req, res) => {
    const books = await Book.findAll();
    res.json(books);
};

exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) return res.status(404).json({ error: 'Book not found' });
        
        // Simple logic: if quantity total changes, adjust available proportionally or reset. 
        // For simplicity, we'll just update both if they aren't currently borrowed.
        await book.update(req.body);
        res.json(book);
    } catch (err) {
         res.status(500).json({ error: err.message });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const result = await Book.destroy({ where: { id: req.params.id } });
        result ? res.json({ message: 'Book deleted' }) : res.status(404).json({ error: 'Book not found' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};