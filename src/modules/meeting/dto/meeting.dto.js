const { toDate } = require('../../../utils/date');

function validateMeetingBody(body) {
  const errors = [];

  if (!body.userId) errors.push('userId is required');
  if (!body.title) errors.push('title is required');
  if (!body.startTime) errors.push('startTime is required');
  if (!body.endTime) errors.push('endTime is required');

  const start = toDate(body.startTime);
  const end = toDate(body.endTime);

  if (!start || !end) errors.push('startTime and endTime must be valid ISO dates');
  if (start && end && start >= end) errors.push('startTime must be before endTime');

  if (errors.length) {
    const err = new Error(errors.join(', '));
    err.statusCode = 400;
    throw err;
  }

  return { start, end };
}

module.exports = { validateMeetingBody };

