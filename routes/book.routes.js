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

router.get('/', getAllBooks);
router.get('/:code', getBookByCode);
router.post('/', addBook);
router.put('/:code', updateBook);
router.patch('/:code/borrow', borrowBook);
router.patch('/:code/return', returnBook);
router.delete('/:code', deleteBook);

module.exports = router;