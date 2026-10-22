const { users } = require('../db');

const signup = (req, res) => {
  const { code, username, email, password } = req.body;
  
  const existingUser = users.find(u => u.email === email || u.code === code);
  if (existingUser) {
    return res.status(400).json({ error: 'משתמש עם קוד או אימייל זה כבר קיים במערכת.' });
  }

  const newUser = {
    code,
    username,
    email,
    password,
    borrowedBooks: []
  };

  users.push(newUser);
  res.status(201).json({ message: 'המשתמש נרשם בהצלחה', user: newUser });
};

const signin = (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'שגיאה: פרטי ההתחברות שגויים.' });
  }

  res.json({ message: 'התחברות בוצעה בהצלחה', user });
};

const getAllUsers = (req, res) => {
  res.json(users);
};

module.exports = {
  signup,
  signin,
  getAllUsers
};