const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');

// --- Auth Routes ---
router.post('/auth/register', validate(schemas.register), authController.register);
router.post('/auth/login', validate(schemas.login), authController.login);

// --- User Management (Admin Only) ---
router.put('/users/:id/approve', authenticate, authorize('Admin'), userController.approveUser);
router.get('/users', authenticate, authorize('Admin'), userController.getAllUsers);

// --- Book Management ---
// Create/Update/Delete (Admin Only)
router.post('/books', authenticate, authorize('Admin'), validate(schemas.book), bookController.createBook);
router.put('/books/:id', authenticate, authorize('Admin'), bookController.updateBook);
router.delete('/books/:id', authenticate, authorize('Admin'), bookController.deleteBook);
// View (Everyone authenticated)
router.get('/books', authenticate, bookController.getBooks);

// --- Borrowing Operations ---
// Borrow (Member only)
router.post('/borrow', authenticate, authorize('Member'), borrowController.borrowBook);
// Return (Member for self, Librarian for others)
router.post('/return', authenticate, authorize(['Member', 'Librarian']), borrowController.returnBook);
// History (Librarian gets all, Member gets theirs)
router.get('/history', authenticate, authorize(['Member', 'Librarian']), borrowController.getHistory);

module.exports = router;