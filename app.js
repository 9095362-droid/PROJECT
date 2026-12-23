const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const bookRoutes = require('./routes/book.routes');
const userRoutes = require('./routes/user.routes');
const { addCurrentDate, logGetRequestDate } = require('./middlewares/date.middleware');
const { notFoundHandler, generalErrorHandler } = require('./middlewares/error.middleware');

const app = express();
const PORT = 5000;

// 1. הגדרות כלליות ו־CORS
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// 2. Middleware מותאם אישית
app.use(addCurrentDate);
app.use(logGetRequestDate);

app.get('/', (req, res) => {
  res.send('ברוכים הבאים למערכת ניהול הספרים והמשתמשים');
});

app.use('/books', bookRoutes);
app.use('/users', userRoutes);

app.use(notFoundHandler);
app.use(generalErrorHandler);

app.listen(PORT, () => {
  console.log(`השרת רץ בהצלחה בכתובת: http://localhost:${PORT}`);
});