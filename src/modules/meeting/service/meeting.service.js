const { Op } = require('sequelize');
const Meeting = require('../model/meeting.model');

class MeetingService {
  async hasConflict({ userId, startTime, endTime, excludeId }) {
    const where = {
      userId,
      startTime: { [Op.lt]: endTime },
      endTime: { [Op.gt]: startTime }
    };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    const conflict = await Meeting.findOne({ where });
    return !!conflict;
  }

  async createMeeting(data) {
    const conflict = await this.hasConflict(data);
    if (conflict) {
      const err = new Error('Time slot already booked');
      err.statusCode = 400;
      throw err;
    }
    return Meeting.create(data);
  }

  async getMeetingById(id) {
    const meeting = await Meeting.findByPk(id);
    if (!meeting) {
      const err = new Error('Meeting not found');
      err.statusCode = 404;
      throw err;
    }
    return meeting;
  }

  async updateMeeting(id, data) {
    const meeting = await this.getMeetingById(id);

    const conflict = await this.hasConflict({
      ...data,
      excludeId: id
    });

    if (conflict) {
      const err = new Error('Time slot already booked');
      err.statusCode = 400;
      throw err;
    }

    await meeting.update(data);
    return meeting;
  }

  async deleteMeeting(id) {
    const meeting = await this.getMeetingById(id);
    await meeting.destroy();
  }

  async listMeetings({ userId, startDate, endDate }) {
    const where = {};

    if (userId) {
      where.userId = userId;
    }

    if (startDate || endDate) {
      where.startTime = {};
      if (startDate) {
        where.startTime[Op.gte] = new Date(startDate);
      }
      if (endDate) {
        where.startTime[Op.lte] = new Date(endDate);
      }
    }

    return Meeting.findAll({ where });
  }
}

module.exports = new MeetingService();
