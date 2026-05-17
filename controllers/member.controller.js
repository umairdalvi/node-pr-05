const Member = require('../models/member.model');

const addMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json({ message: 'Successful', data: member });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMembers = async (req, res) => {
  try {
    const members = await Member.find();

    if (!members) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: members });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: member });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const updatedMember = await Member.findByIdAndUpdate(req.params.id, req.body);

    if (!updatedMember) return res.status(404).json({ message: 'Not found' });

    res.status(200).json({ message: 'Updated', data: updatedMember });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const deletedMember = await Member.findByIdAndDelete(req.params.id);

    if (!deletedMember) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted', data: deletedMember });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addMember, getMember, getMembers, updateMember, deleteMember };
