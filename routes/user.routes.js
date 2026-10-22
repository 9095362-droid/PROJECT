const express = require('express');
const router = express.Router();
const {
  signup,
  signin,
  getAllUsers
} = require('../controllers/user.controller');

router.post('/signup', signup);
router.post('/signin', signin);
router.get('/', getAllUsers);

module.exports = router;