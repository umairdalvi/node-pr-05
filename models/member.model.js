const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    contactDetails: {
      name: String,
      phone: Number
    },
    borrowedBooks: [
      {
        book: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Book'
        },
        borrowedAt: Date,
        dueDate: Date,
        returned: {
          type: Boolean,
          default: false
        }
      }
    ],
    fines: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Member', memberSchema);
