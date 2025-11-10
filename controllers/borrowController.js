const { Book, BorrowedBook, sequelize } = require('../models');

exports.borrowBook = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { bookId } = req.body;
        const book = await Book.findByPk(bookId, { transaction: t });

        if (!book || book.availableQuantity < 1) {
            await t.rollback();
            return res.status(400).json({ error: 'Book not available' });
        }

        // Optional: Check if user already has this book borrowed and not returned
        const existingBorrow = await BorrowedBook.findOne({
            where: { userId: req.user.id, bookId, status: 'Borrowed' },
            transaction: t
        });
        if (existingBorrow) {
             await t.rollback();
             return res.status(400).json({ error: 'You already have this book borrowed.' });
        }

        await book.decrement('availableQuantity', { transaction: t });
        const borrow = await BorrowedBook.create({
            userId: req.user.id,
            bookId: book.id,
            status: 'Borrowed'
        }, { transaction: t });

        await t.commit();
        res.status(201).json(borrow);
    } catch (err) {
        await t.rollback();
        res.status(500).json({ error: err.message });
    }
};

exports.returnBook = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        // Users return their own books, Librarians can return any by passing borrowId
        const { borrowId } = req.body; 
        let whereClause = { id: borrowId, status: 'Borrowed' };

        // If it's a strictly "Member" returning, ensure it's THEIR record
        if (req.user.role === 'Member') {
             whereClause.userId = req.user.id;
        }

        const borrowRecord = await BorrowedBook.findOne({ where: whereClause, transaction: t });

        if (!borrowRecord) {
            await t.rollback();
            return res.status(404).json({ error: 'Active borrow record not found.' });
        }

        borrowRecord.status = 'Returned';
        borrowRecord.returnDate = new Date();
        await borrowRecord.save({ transaction: t });

        await Book.increment('availableQuantity', { by: 1, where: { id: borrowRecord.bookId }, transaction: t });

        await t.commit();
        res.json({ message: 'Book returned successfully', borrowRecord });
    } catch (err) {
        await t.rollback();
        res.status(500).json({ error: err.message });
    }
};

exports.getHistory = async (req, res) => {
    // Librarian sees all, Member sees own
    const where = req.user.role === 'Member' ? { userId: req.user.id } : {};
    const history = await BorrowedBook.findAll({ where, include: ['User', 'Book'] });
    res.json(history);
};