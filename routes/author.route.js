const authorRouter = require('express').Router();

const { addAuthor, getAllAuthors, getAuthor, updateAuthor, deleteAuthor } = require('../controllers/author.controller');

authorRouter.post('/', addAuthor);
authorRouter.get('/', getAllAuthors);
authorRouter.get('/:id', getAuthor);
authorRouter.patch('/:id', updateAuthor);
authorRouter.delete('/:id', deleteAuthor);

module.exports = { authorRouter };
