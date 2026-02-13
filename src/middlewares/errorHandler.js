const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err.message === 'User not found' || err.message === 'Meeting not found') {
    return res.status(404).json({ message: err.message });
  }

  if (err.message === 'Time slot already booked') {
    return res.status(400).json({ message: err.message });
  }

  return res.status(500).json({ message: 'Internal server error' });
};

module.exports = errorHandler;
