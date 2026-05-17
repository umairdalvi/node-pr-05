const { addBook, getBook, getBooks, updateBook, deleteBook } = require('../controllers/book.controller');

const bookRouter = require('express').Router();

bookRouter.post('/', addBook);
bookRouter.get('/', getBooks);
bookRouter.get('/:id', getBook);
bookRouter.patch('/:id', updateBook);
bookRouter.delete('/:id', deleteBook);

module.exports = { bookRouter };
