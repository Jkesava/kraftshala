const { validateCreateUser } = require('../dto/user.dto');
const userService = require('../service/user.service');

async function createUser(req, res, next) {
  try {
    validateCreateUser(req.body);
    const user = await userService.createUser(req.body);
    return res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

async function getUser(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id);
    return res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = { createUser, getUser };
