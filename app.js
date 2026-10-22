const express = require('express');
const { books, users } = require('./db');

const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('ברוכים הבאים למערכת ניהול הספרים');
});

app.get('/books', (req, res) => {
  let { page = 1, limit = 5, name } = req.query;
  
  page = parseInt(page);
  limit = parseInt(limit);
  
  let resultBooks = [...books];
  
  if (name) {
    resultBooks = resultBooks.filter(book => book.name.includes(name));
  }
  
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedBooks = resultBooks.slice(startIndex, endIndex);
  
  res.json({
    totalItems: resultBooks.length,
    currentPage: page,
    totalPages: Math.ceil(resultBooks.length / limit),
    books: paginatedBooks
  });
});

app.get('/books/:code', (req, res) => {
  const code = parseInt(req.params.code);
  const book = books.find(b => b.code === code);
  
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר עם קוד זה לא נמצא במערכת.' });
  }
  
  res.json(book);
});

app.post('/books', (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.status(201).json({ message: 'הספר נוסף בהצלחה', newBook });
});

app.put('/books/:code', (req, res) => {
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
});

app.patch('/books/:code/borrow', (req, res) => {
  const code = parseInt(req.params.code);
  const { userCode } = req.body;
  
  const book = books.find(b => b.code === code);
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא.' });
  }

  if (book.isBorrowed) {
    return res.status(400).json({ error: 'שגיאה: הספר כבר מושאל.' });
  }

  book.isBorrowed = true;
  const currentDate = new Date().toISOString().split('T')[0];
  
  book.borrowUserHistory.push({
    borrowDate: currentDate,
    userCode: userCode
  });

  res.json({ message: 'הספר הושאל בהצלחה', book });
});

app.patch('/books/:code/return', (req, res) => {
  
  const code = parseInt(req.params.code);
  
  const book = books.find(b => b.code === code);
  if (!book) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא.' });
  }

  book.isBorrowed = false;
  
  res.json({ message: 'הספר הוחזר בהצלחה', book });
});

app.delete('/books/:code', (req, res) => {
  const code = parseInt(req.params.code);
  const bookIndex = books.findIndex(b => b.code === code);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'שגיאה: ספר לא נמצא ולכן לא ניתן למחוק אותו.' });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json({ message: 'הספר נמחק בהצלחה', deletedBook });
});

app.listen(PORT, () => {
  console.log(`השרת רץ בהצלחה בכתובת: http://localhost:${PORT}`);
});