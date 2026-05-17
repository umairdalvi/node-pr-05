const Shelf = require('../models/shelf.model');
const Book = require('../models/book.model');

const addShelf = async (req, res) => {
  try {
    const shelf = await Shelf.create(req.body);
    res.status(201).json({ message: 'Successful', data: shelf });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getShelves = async (req, res) => {
  try {
    const shelves = await Shelf.find();

    if (!shelves) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: shelves });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getShelf = async (req, res) => {
  try {
    const shelf = await Shelf.findById(req.params.id);

    if (!shelf) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: shelf });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateShelf = async (req, res) => {
  try {
    const updatedShelf = await Shelf.findByIdAndUpdate(req.params.id, req.body);

    if (!updatedShelf) return res.status(404).json({ message: 'Not found' });

    res.status(200).json({ message: 'Updated', data: updatedShelf });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteShelf = async (req, res) => {
  try {
    const deletedShelf = await Shelf.findByIdAndDelete(req.params.id);

    if (!deletedShelf) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted', data: deletedShelf });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getShelfBooks = async (req, res) => {
  try {
    const books = await Book.find({
      publisher: req.params.id
    }).populate('author publisher');

    res.status(200).json({ message: 'Successful', data: books });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addShelf, getShelves, getShelf, updateShelf, deleteShelf, getShelfBooks };
