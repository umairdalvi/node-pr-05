const {
  getLibraries,
  getLibrary,
  addLibrary,
  updateLibrary,
  deleteLibrary
} = require('../controllers/library.controller');

const libraryRouter = require('express').Router();

libraryRouter.get('/', getLibraries);
libraryRouter.get('/:id', getLibrary);
libraryRouter.post('/', addLibrary);
libraryRouter.patch('/:id', updateLibrary);
libraryRouter.delete('/:id', deleteLibrary);

module.exports = { libraryRouter };
