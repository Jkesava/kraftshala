const validateUserCreate = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res
      .status(400)
      .json({ message: 'name and email are required' });
  }

  next();
};

module.exports = { validateUserCreate };
