const User = require('../model/user.model');

async function createUser(data) {
  return User.create(data);
}

async function getUserById(id) {
  const user = await User.findByPk(id);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
}

module.exports = { createUser, getUserById };
