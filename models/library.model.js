const mongoose = require('mongoose');

const librarySchema = new mongoose.Schema({
  libraryLocation: {
    type: String,
    required: true
  },
  staff: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff'
    }
  ],
  shelves: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shelf'
    }
  ],
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member'
    }
  ]
});

module.exports = mongoose.model('Library', librarySchema);
