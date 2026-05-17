const { getMembers, getMember, addMember, updateMember, deleteMember } = require('../controllers/member.controller');

const memberRouter = require('express').Router();

memberRouter.get('/', getMembers);
memberRouter.get('/:id', getMember);
memberRouter.post('/', addMember);
memberRouter.patch('/:id', updateMember);
memberRouter.delete('/:id', deleteMember);

module.exports = { memberRouter };
