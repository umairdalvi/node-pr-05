const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: true
    },
    publisher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Publisher',
      required: true
    },
    year: Number,
    format: String,
    category: String,
    isbn: {
      type: String,
      unique: true
    },
    shelf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shelf'
    },
    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
