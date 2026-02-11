const { validateMeetingBody } = require('../dto/meeting.dto');
const meetingService = require('../service/meeting.service');
const { toDate } = require('../../../utils/date');

async function createMeeting(req, res, next) {
  try {
    const { start, end } = validateMeetingBody(req.body);

    const meeting = await meetingService.createMeeting({
      userId: req.body.userId,
      title: req.body.title,
      startTime: start,
      endTime: end
    });

    return res.status(201).json(meeting);
  } catch (err) {
    next(err);
  }
}

async function listMeetings(req, res, next) {
  try {
    const filters = {};
    if (req.query.userId) filters.userId = Number(req.query.userId);
    if (req.query.startDate) filters.startDate = toDate(req.query.startDate);
    if (req.query.endDate) filters.endDate = toDate(req.query.endDate);

    const meetings = await meetingService.listMeetings(filters);
    return res.status(200).json(meetings);
  } catch (err) {
    next(err);
  }
}

async function getMeeting(req, res, next) {
  try {
    const meeting = await meetingService.getMeetingById(req.params.id);
    return res.status(200).json(meeting);
  } catch (err) {
    next(err);
  }
}

async function updateMeeting(req, res, next) {
  try {
    // optional partial validation
    if (req.body.startTime || req.body.endTime) {
      const start = req.body.startTime ? new Date(req.body.startTime) : null;
      const end = req.body.endTime ? new Date(req.body.endTime) : null;
      if (start && end && start >= end) {
        const e = new Error('startTime must be before endTime');
        e.statusCode = 400;
        throw e;
      }
    }

    const meeting = await meetingService.updateMeeting(req.params.id, req.body);
    return res.status(200).json(meeting);
  } catch (err) {
    next(err);
  }
}

async function deleteMeeting(req, res, next) {
  try {
    await meetingService.deleteMeeting(req.params.id);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createMeeting,
  listMeetings,
  getMeeting,
  updateMeeting,
  deleteMeeting
};
