const { authorRouter } = require('./author.route');
const { bookRouter } = require('./book.route');
const { libraryRouter } = require('./library.route');
const { memberRouter } = require('./member.route');
const { publisherRouter } = require('./publisher.route');
const { shelfRouter } = require('./shelf.route');
const { staffRouter } = require('./staff.route');

const apiRouter = require('express').Router();

apiRouter.use('/books', bookRouter);
apiRouter.use('/authors', authorRouter);
apiRouter.use('/publishers', publisherRouter);
apiRouter.use('/shelves', shelfRouter);
apiRouter.use('/members', memberRouter);
apiRouter.use('/staff', staffRouter);
apiRouter.use('/libraries', libraryRouter);

module.exports = { apiRouter };
    