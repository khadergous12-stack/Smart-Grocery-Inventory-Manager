// utils/generateToken.js — create a signed JWT for a user id

const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  return jwt.sign({ id: userId }, secret, { expiresIn: '30d' });
};

module.exports = generateToken;
