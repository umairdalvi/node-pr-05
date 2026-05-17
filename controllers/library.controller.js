const Library = require('../models/library.model');

const addLibrary = async (req, res) => {
  try {
    const library = await Library.create(req.body);
    res.status(201).json({ message: 'Successful', data: library });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getLibraries = async (req, res) => {
  try {
    const libraries = await Library.find();

    if (!libraries) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: libraries });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getLibrary = async (req, res) => {
  try {
    const library = await Library.findById(req.params.id);

    if (!library) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: library });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateLibrary = async (req, res) => {
  try {
    const updatedLibrary = await Library.findByIdAndUpdate(req.params.id, req.body);

    if (!updatedLibrary) return res.status(404).json({ message: 'Not found' });

    res.status(200).json({ message: 'Updated', data: updatedLibrary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteLibrary = async (req, res) => {
  try {
    const deletedLibrary = await Library.findByIdAndDelete(req.params.id);

    if (!deletedLibrary) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted', data: deletedLibrary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addLibrary, getLibraries, getLibrary, updateLibrary, deleteLibrary };
