// middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');

// יצירת טוקן לפי פרטי המשתמש עם תוקף של 5 דקות
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, code: user.code, email: user.email, isAdmin: user.isAdmin },
    process.env.JWT_SECRET || 'your_super_secret_key_here',
    { expiresIn: '5m' }
  );
};

// Middleware לבדיקת האם למשתמש יש הרשאה (טוקן תקף)
const checkAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'שגיאה: אין הרשאה, חסר טוקן זיהוי.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_key_here');
    req.user = decoded; // שמירת נתוני המשתמש בתוך אובייקט הבקשה
    next();
  } catch (err) {
    return res.status(403).json({ message: 'שגיאה: הטוקן פג תוקף או אינו תקף.' });
  }
};

// Middleware לבדיקת האם המשתמש הוא מנהל
const checkAdmin = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'שגיאה: נדרשות הרשאות מנהל לביצוע פעולה זו.' });
  }
  next();
};

module.exports = {
  generateToken,
  checkAuth,
  checkAdmin
};