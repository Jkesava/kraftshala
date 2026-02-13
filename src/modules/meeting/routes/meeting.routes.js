const express = require('express');
const {
  createMeeting,
  getMeetingById,
  updateMeeting,
  deleteMeeting,
  listMeetings
} = require('../interface/meeting.controller');
const { validateMeeting } = require('../dto/meeting.dto');

const router = express.Router();

router.post('/', validateMeeting, createMeeting);
router.get('/', listMeetings);
router.get('/:id', getMeetingById);
router.put('/:id', validateMeeting, updateMeeting);
router.delete('/:id', deleteMeeting);

module.exports = router;
