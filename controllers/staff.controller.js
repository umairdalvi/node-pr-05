const Staff = require('../models/staff.model');

const addStaffMember = async (req, res) => {
  try {
    const staff = await Staff.create(req.body);
    res.status(201).json({ message: 'Successful', data: staff });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getStaffMembers = async (req, res) => {
  try {
    const staffMembers = await Staff.find();

    if (!staffMembers) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: staffMembers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getStaffMember = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);

    if (!staff) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Successful', data: staff });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateStaffMember = async (req, res) => {
  try {
    const updatedStaffMember = await Staff.findByIdAndUpdate(req.params.id, req.body);

    if (!updatedStaffMember) return res.status(404).json({ message: 'Not found' });

    res.status(200).json({ message: 'Updated', data: updatedStaffMember });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteStaffMember = async (req, res) => {
  try {
    const deletedStaff = await Staff.findByIdAndDelete(req.params.id);

    if (!deletedStaff) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted', data: deletedStaff });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addStaffMember, getStaffMember, getStaffMembers, updateStaffMember, deleteStaffMember };
