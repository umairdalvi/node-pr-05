const {
  getShelves,
  getShelf,
  getShelfBooks,
  addShelf,
  updateShelf,
  deleteShelf
} = require('../controllers/shelf.controller');

const shelfRouter = require('express').Router();

shelfRouter.get('/', getShelves);
shelfRouter.get('/:id', getShelf);
shelfRouter.get('/:id/books', getShelfBooks);
shelfRouter.post('/', addShelf);
shelfRouter.patch('/:id', updateShelf);
shelfRouter.delete('/:id', deleteShelf);

module.exports = { shelfRouter };
