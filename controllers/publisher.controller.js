const Publisher = require('../models/publisher.model');
const Book = require('../models/book.model');

const addPublisher = async (req, res) => {
  try {
    const publisher = await Publisher.create(req.body);
    res.status(201).json({ message: 'Successful', data: publisher });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPublishers = async (req, res) => {
  try {
    const publishers = await Publisher.find();

    if (!publishers) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: publishers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPublisher = async (req, res) => {
  try {
    const publisher = await Publisher.findById(req.params.id);

    if (!publisher) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: publisher });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updatePublisher = async (req, res) => {
  try {
    const updatedPublisher = await Publisher.findByIdAndUpdate(req.params.id, req.body);

    if (!updatedPublisher) return res.status(404).json({ message: 'Not found' });

    res.status(200).json({ message: 'Updated', data: updatedPublisher });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deletePublisher = async (req, res) => {
  try {
    const deletedPublisher = await Publisher.findByIdAndDelete(req.params.id);

    if (!deletedPublisher) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted', data: deletedPublisher });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPublisherBooks = async (req, res) => {
  try {
    const books = await Book.find({
      publisher: req.params.id
    }).populate('author shelf');

    res.status(200).json({ message: 'Successful', data: books });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addPublisher, getPublisher, getPublishers, getPublisherBooks, updatePublisher, deletePublisher };
