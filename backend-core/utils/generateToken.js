const jwt = require('jsonwebtoken');

/**
 * Generates a JWT token for a given user ID
 * @param {String} userId - MongoDB user _id
 * @returns {String} signed JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;