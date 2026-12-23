// controllers/user.controller.js
const User = require('../models/user.model');
const { generateToken } = require('../middlewares/auth.middleware');

const signup = async (req, res, next) => {
  try {
    const { code, username, email, password, isAdmin } = req.body;
    
    const existingUser = await User.findOne({ $or: [{ email }, { code }] });
    if (existingUser) {
      const error = new Error('משתמש עם קוד או אימייל זה כבר קיים במערכת.');
      error.status = 400;
      return next(error);
    }

    const newUser = new User({
      code,
      username,
      email,
      password,
      isAdmin: isAdmin || false,
      borrowedBooks: []
    });

    await newUser.save();
    
    // יצירת טוקן בעת הצלחה בהרשמה
    const token = generateToken(newUser);

    res.status(201).json({ message: 'המשתמש נרשם בהצלחה', token, user: newUser });
  } catch (err) {
    next(err);
  }
};

const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error('שגיאה: פרטי ההתחברות שגויים.');
      error.status = 401;
      return next(error);
    }

    const isMatch = await User.comparePassword(password, user.password);
    if (!isMatch) {
      const error = new Error('שגיאה: פרטי ההתחברות שגויים.');
      error.status = 401;
      return next(error);
    }

    // יצירת טוקן בעت הצלחה בהתחברות
    const token = generateToken(user);

    res.json({ message: 'התחברות בוצעה בהצלחה', token, user });
  } catch (err) {
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// עדכון משתמש (וידוא קוד זהה או מנהל)
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // בדיקה האם המשתמש המבקש הוא אכן בעל הקוד/השחקן או מנהל
    if (req.user.id !== id && !req.user.isAdmin) {
      return res.status(403).json({ message: 'אין הרשאה לעדכן משתמש זה.' });
    }

    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedUser) {
      const error = new Error('המשתמש לא נמצא');
      error.status = 404;
      return next(error);
    }

    res.json({ message: 'המשתמש עודכן בהצלחה', user: updatedUser });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  signup,
  signin,
  getAllUsers,
  updateUser
};