const { Op } = require('sequelize');
const Meeting = require('../model/meeting.model');
const User = require('../../user/model/user.model');

async function ensureUserExists(userId) {
  const user = await User.findByPk(userId);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
}

async function findConflict({ userId, startTime, endTime, excludeId }) {
  const where = {
    userId,
    startTime: { [Op.lt]: endTime },
    endTime: { [Op.gt]: startTime }
  };

  if (excludeId) {
    where.id = { [Op.ne]: excludeId };
  }

  return Meeting.findOne({ where });
}

async function createMeeting(data) {
  await ensureUserExists(data.userId);

  const conflict = await findConflict({
    userId: data.userId,
    startTime: data.startTime,
    endTime: data.endTime
  });

  if (conflict) {
    const err = new Error('Time slot already booked');
    err.statusCode = 400;
    throw err;
  }

  return Meeting.create(data);
}

async function listMeetings(filters) {
  const where = {};

  if (filters.userId) {
    where.userId = filters.userId;
  }

  if (filters.startDate || filters.endDate) {
    where.startTime = {};
    if (filters.startDate) {
      where.startTime[Op.gte] = filters.startDate;
    }
    if (filters.endDate) {
      where.startTime[Op.lte] = filters.endDate;
    }
  }

  return Meeting.findAll({ where, order: [['startTime', 'ASC']] });
}

async function getMeetingById(id) {
  const meeting = await Meeting.findByPk(id);
  if (!meeting) {
    const err = new Error('Meeting not found');
    err.statusCode = 404;
    throw err;
  }
  return meeting;
}

async function updateMeeting(id, data) {
  const meeting = await getMeetingById(id);

  if (data.userId && data.userId !== meeting.userId) {
    await ensureUserExists(data.userId);
  }

  const userId = data.userId || meeting.userId;
  const startTime = data.startTime || meeting.startTime;
  const endTime = data.endTime || meeting.endTime;

  const conflict = await findConflict({
    userId,
    startTime,
    endTime,
    excludeId: id
  });

  if (conflict) {
    const err = new Error('Time slot already booked');
    err.statusCode = 400;
    throw err;
  }

  await meeting.update({
    userId,
    title: data.title ?? meeting.title,
    startTime,
    endTime
  });

  return meeting;
}

async function deleteMeeting(id) {
  const meeting = await getMeetingById(id);
  await meeting.destroy();
}

module.exports = {
  createMeeting,
  listMeetings,
  getMeetingById,
  updateMeeting,
  deleteMeeting
};
