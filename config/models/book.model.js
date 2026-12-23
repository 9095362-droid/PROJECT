// models/book.model.js
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  reviews: {
    type: [String],
    default: []
  },
  author: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true }
  }
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;