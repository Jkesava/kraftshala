const validateMeeting = (req, res, next) => {
  const { title, userId, startTime, endTime } = req.body;

  if (!title || !userId || !startTime || !endTime) {
    return res.status(400).json({
      message: 'title, userId, startTime, and endTime are required'
    });
  }

  const start = new Date(startTime);
  const end = new Date(endTime);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return res.status(400).json({ message: 'Invalid date format' });
  }

  if (start >= end) {
    return res
      .status(400)
      .json({ message: 'startTime must be before endTime' });
  }

  req.validatedData = {
    title,
    userId,
    startTime: start,
    endTime: end
  };

  next();
};

module.exports = { validateMeeting };
