const rateLimit = require('express-rate-limit');

// Limite generale: protege tout le site contre les abus basiques.
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

// Limite stricte sur la tentative de connexion admin: freine le brute-force.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Trop de tentatives. Reessaie dans quelques minutes.',
});

module.exports = { generalLimiter, loginLimiter };
