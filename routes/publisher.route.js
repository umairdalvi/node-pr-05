const publisherRouter = require('express').Router();
const {
  addPublisher,
  getPublisher,
  getPublishers,
  getPublisherBooks,
  updatePublisher,
  deletePublisher
} = require('../controllers/publisher.controller');

publisherRouter.post('/', addPublisher);
publisherRouter.get('/', getPublishers);
publisherRouter.get('/:id', getPublisher);
publisherRouter.get('/:id/books', getPublisherBooks);
publisherRouter.patch('/:id', updatePublisher);
publisherRouter.delete('/:id', deletePublisher);

module.exports = { publisherRouter };
