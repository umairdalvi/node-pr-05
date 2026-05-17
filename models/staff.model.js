const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema(
  {
    contactDetails: {
      name: String,
      phone: Number
    },
    libraryLocation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Library'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Staff', staffSchema);
