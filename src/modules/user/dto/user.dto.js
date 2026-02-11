function validateCreateUser(body) {
  const errors = [];
  if (!body.name) errors.push('name is required');
  if (!body.email) errors.push('email is required');

  if (errors.length) {
    const error = new Error(errors.join(', '));
    error.statusCode = 400;
    throw error;
  }
}

module.exports = { validateCreateUser };

