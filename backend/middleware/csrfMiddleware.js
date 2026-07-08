const crypto = require('crypto');

const csrfTokens = new Map();

const generateCsrfToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

const csrfProtection = (req, res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const token = req.headers['x-csrf-token'] || req.body._csrf;
  const userId = req.user?._id?.toString();

  if (!userId || !token || !csrfTokens.has(userId) || csrfTokens.get(userId) !== token) {
    return res.status(403).json({ message: 'Invalid CSRF token' });
  }

  next();
};

const getCsrfToken = (req, res) => {
  const userId = req.user?._id?.toString();
  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  let token = csrfTokens.get(userId);
  if (!token) {
    token = generateCsrfToken();
    csrfTokens.set(userId, token);
  }

  res.json({ csrfToken: token });
};

module.exports = { csrfProtection, getCsrfToken };
