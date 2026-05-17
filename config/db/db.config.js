const mongoose = require('mongoose');

const db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`DB Connection OK`);
  } catch (err) {
    console.log(`Error: db.config.js: ${err.message}`);
  }
};

module.exports = { db };
