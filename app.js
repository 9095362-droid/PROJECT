const express = require('express');
const bookRoutes = require('./routes/book.routes');
const userRoutes = require('./routes/user.routes');

const app = express();
const PORT = 5000;

// Middleware לקריאת JSON
app.use(express.json());

app.get('/', (req, res) => {
  res.send('ברוכים הבאים למערכת ניהול הספרים והמשתמשים');
});

app.use('/books', bookRoutes);
app.use('/users', userRoutes);

// הפעלת השרת
app.listen(PORT, () => {
  console.log(`השרת רץ בהצלחה בכתובת: http://localhost:${PORT}`);
});