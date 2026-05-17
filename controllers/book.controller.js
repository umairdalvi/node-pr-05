const Book = require('../models/book.model');

const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ message: 'Created Successfully', data: book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book Fetched Successfully', data: book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBooks = async (req, res) => {
  try {
    const filter = {};

    if (req.query.author) filter.author = req.query.author;

    if (req.query.publisher) filter.publisher = req.query.publisher;

    if (req.query.category) filter.category = req.query.category;

    if (req.query.year) filter.year = Number(req.query.year);

    const books = await Book.find(filter)
      .populate('author', 'name')
      .populate('publisher', 'name')
      .populate('shelf', 'shelfNumber');

    if (!books) return res.status(404).json({ message: 'No books found' });
    res.status(200).json({ message: 'Books Fetched Successfully', data: books });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body);
    if (!updateBook) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book Updated Successfully', data: updatedBook });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book Deleted Successfully', data: deletedBook });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addBook, getBook, getBooks, updateBook, deleteBook };
