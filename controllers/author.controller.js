const Author = require('../models/author.model');

const addAuthor = async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json({ message: 'Created Successfully', data: author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAuthor = async (req, res) => {
  try {
    const author = await Author.find(req.params.id);
    res.status(201).json({ message: 'Author Found', data: author });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllAuthors = async (req, res) => {
  try {
    const authors = await Author.find();
    res.status(201).json({ message: 'Author Found', data: authors });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateAuthor = async (req, res) => {
  try {
    const updatedAuthor = await Author.findByIdAndUpdate(req.params.id, req.body);
    res.status(201).json({ message: 'Author Found', data: updatedAuthor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteAuthor = async (req, res) => {
  try {
    const deletedAuthor = await Book.findByIdAndDelete(req.params.id);
    if (!deletedAuthor) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book Deleted Successfully', data: deletedAuthor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addAuthor, getAuthor, getAllAuthors, updateAuthor, deleteAuthor };
