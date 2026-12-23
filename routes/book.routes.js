const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookByCode,
  addBook,
  updateBook,
  borrowBook,
  returnBook,
  deleteBook
} = require('../controllers/book.controller');

// ייבוא ה־Middlewares להרשאות
const { checkAuth, checkAdmin } = require('../middlewares/auth.middleware');

// נתיבים פתוחים לכולם (צפייה בספרים)
router.get('/', getAllBooks);
router.get('/:code', getBookByCode);

// נתיבים הדורשים הרשאת מנהל (הוספה, עדכון ומחיקה)
router.post('/', checkAuth, checkAdmin, addBook);
router.put('/:code', checkAuth, checkAdmin, updateBook);
router.delete('/:code', checkAuth, checkAdmin, deleteBook);

// נתיבים הדורשים אימות משתמש (השאלה והחזרה)
router.patch('/:code/borrow', checkAuth, borrowBook);
router.patch('/:code/return', checkAuth, returnBook);

module.exports = router;