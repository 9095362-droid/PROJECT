const express = require('express');
const router = express.Router();
const { signup, signin, getAllUsers, updateUser } = require('../controllers/user.controller');
const { checkAuth, checkAdmin } = require('../middlewares/auth.middleware');

router.post('/signup', signup);
router.post('/signin', signin);

// 1) קבלת כל המשתמשים - הרשאת מנהל בלבד
router.get('/', checkAuth, checkAdmin, getAllUsers);

// 2) עדכון משתמש - משתמש קיים או מנהל
router.put('/:id', checkAuth, updateUser);

module.exports = router;