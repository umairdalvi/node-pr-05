require('dotenv').config();
const express = require('express');
const { db } = require('./config/db/db.config');
const { apiRouter } = require('./routes/api.route');

db();

const app = express();

const port = process.env.PORT || 2200;

app.use(express.json());

app.use('/api', apiRouter);

app.get('/', (req, res) => {
  res.end('Server is running');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
