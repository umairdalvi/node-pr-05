const mongoose = require('mongoose');

const shelfSchema = new mongoose.Schema({
  shelfNumber: {
    type: String,
    required: true
  },
  location: String,
  categories: [String],
  books: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book'
    }
  ]
});

module.exports = mongoose.model('Shelf', shelfSchema);
