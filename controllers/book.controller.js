const { books, users } = require('../db');

const getAllBooks = (req, res) => {
  let { page = 1, limit = 5, name } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);
  
  let resultBooks = [...books];
  
  if (name) {
    resultBooks = resultBooks.filter(book => book.name.includes(name));
  }
  
  const startIndex = (page - 1) * limit;
  const paginatedBooks = resultBooks.slice(startIndex, startIndex + limit);
  
  res.json({
    totalItems: resultBooks.length,
    currentPage: page,
    totalPages: Math.ceil(resultBooks.length / limit),
    books: paginatedBooks
  });
};

const getBookByCode = (req, res) => {
  const code = parseInt(req.params.code);
  const book = books.find(b => b.code === code);
  
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר עם קוד זה לא נמצא במערכת.' });
  }
  
  res.json(book);
};

const addBook = (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.status(201).json({ message: 'הספר נוסף בהצלחה', newBook });
};

const updateBook = (req, res) => {
  const code = parseInt(req.params.code);
  const bookIndex = books.findIndex(b => b.code === code);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'שגיאה: ספר עם קוד זה לא נמצא לצורך עדכון.' });
  }

  const { isBorrowed, questions, borrowReturnHistory, borrowUserHistory, ...updateData } = req.body;
  
  books[bookIndex] = {
    ...books[bookIndex],
    ...updateData
  };

  res.json({ message: 'הספר עודכן בהצלחה', book: books[bookIndex] });
}

const borrowBook = (req, res) => {
  const code = parseInt(req.params.code);
  const { userCode } = req.body;
  
  const book = books.find(b => b.code === code);
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא.' });
  }

  if (book.isBorrowed) {
    return res.status(400).json({ error: 'שגיאה: הספר כבר מושאל.' });
  }

  const user = users.find(u => u.code === userCode);
  if (!user) {
    return res.status(404).json({ error: 'שגיאה: משתמש לא נמצא.' });
  }

  book.isBorrowed = true;
  const currentDate = new Date().toISOString().split('T')[0];
  
  book.borrowUserHistory.push({
    borrowDate: currentDate,
    userCode: userCode
  });

  user.borrowedBooks.push(book.code);

  res.json({ message: 'הספר הושאל בהצלחה', book, user });
};

const returnBook = (req, res) => {
  const code = parseInt(req.params.code);
  const { userCode } = req.body;
  
  const book = books.find(b => b.code === code);
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא.' });
  }

  book.isBorrowed = false;

  if (userCode) {
    const user = users.find(u => u.code === userCode);
    if (user) {
      user.borrowedBooks = user.borrowedBooks.filter(c => c !== code);
    }
  }
  
  res.json({ message: 'הספר הוחזר בהצלחה', book });
};

// מחיקת ספר
const deleteBook = (req, res) => {
  const code = parseInt(req.params.code);
  const bookIndex = books.findIndex(b => b.code === code);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא.' });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json({ message: 'הספר נמחק בהצלחה', deletedBook });
};

module.exports = {
  getAllBooks,
  getBookByCode,
  addBook,
  updateBook,
  borrowBook,
  returnBook,
  deleteBook
};