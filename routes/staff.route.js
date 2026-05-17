const {
  getStaffMember,
  getStaffMembers,
  addStaffMember,
  updateStaffMember,
  deleteStaffMember
} = require('../controllers/staff.controller');

const staffRouter = require('express').Router();

staffRouter.get('/', getStaffMembers);
staffRouter.get('/:id', getStaffMember);
staffRouter.post('/', addStaffMember);
staffRouter.patch('/:id', updateStaffMember);
staffRouter.delete('/:id', deleteStaffMember);

module.exports = { staffRouter };
