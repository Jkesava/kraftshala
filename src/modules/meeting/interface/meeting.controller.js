const meetingService = require('../service/meeting.service');

const createMeeting = async (req, res, next) => {
  try {
    const meeting = await meetingService.createMeeting(req.validatedData);
    return res.status(201).json(meeting);
  } catch (error) {
    next(error);
  }
};

const getMeetingById = async (req, res, next) => {
  try {
    const meeting = await meetingService.getMeetingById(req.params.id);
    return res.status(200).json(meeting);
  } catch (error) {
    next(error);
  }
};

const updateMeeting = async (req, res, next) => {
  try {
    const meeting = await meetingService.updateMeeting(
      req.params.id,
      req.validatedData
    );
    return res.status(200).json(meeting);
  } catch (error) {
    next(error);
  }
};

const deleteMeeting = async (req, res, next) => {
  try {
    await meetingService.deleteMeeting(req.params.id);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const listMeetings = async (req, res, next) => {
  try {
    const { userId, startDate, endDate } = req.query;
    const meetings = await meetingService.listMeetings({
      userId: userId ? parseInt(userId, 10) : undefined,
      startDate,
      endDate
    });
    return res.status(200).json(meetings);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMeeting,
  getMeetingById,
  updateMeeting,
  deleteMeeting,
  listMeetings
};
