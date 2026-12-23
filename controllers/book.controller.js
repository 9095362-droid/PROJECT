const Book = require('../models/book.model');

const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    next(err);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      const error = new Error('הספר המבוקש לא נמצא במערכת');
      error.status = 404;
      return next(error);
    }
    res.json(book);
  } catch (err) {
    next(err);
  }
};

const createBook = async (req, res, next) => {
  try {
    const { name, price, reviews, author } = req.body;
    const newBook = new Book({ name, price, reviews, author });
    await newBook.save();
    res.status(201).json({ message: 'הספר נוסף בהצלחה', book: newBook });
  } catch (err) {
    next(err);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedBook) {
      const error = new Error('הספר לעדכון לא נמצא');
      error.status = 404;
      return next(error);
    }
    res.json({ message: 'הספר עודכן בהצלחה', book: updatedBook });
  } catch (err) {
    next(err);
  }
};

// מחיקת ספר
const deleteBook = async (req, res, next) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      const error = new Error('הספר למחיקה לא נמצא');
      error.status = 404;
      return next(error);
    }
    res.json({ message: 'הספר נמחק בהצלחה' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};

// בתוך controllers/book.controller.js
const borrowBook = async (req, res, next) => {
  try {
    const { bookId } = req.params;
    const userId = req.body.userId || req.user.id;

    if (req.user.id !== userId && !req.user.isAdmin) {
      return res.status(403).json({ message: 'אין הרשאה לבצע השאלה עבור משתמש אחר.' });
    }

    const User = require('../models/user.model');
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'משתמש לא נמצא' });
    }

    if (!user.borrowedBooks.includes(bookId)) {
      user.borrowedBooks.push(bookId);
      await user.save();
    }

    res.json({ message: 'הספר הושאל בהצלחה', user });
  } catch (err) {
    next(err);
  }
};