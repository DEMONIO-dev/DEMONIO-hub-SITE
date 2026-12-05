const crypto = require('crypto');

// Protection CSRF simple a base de token stocke en session (pas de dependance externe).
// Chaque formulaire admin envoie ce token, verifie avant toute action d'ecriture.

function ensureCsrfToken(req, res, next) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  res.locals.csrfToken = req.session.csrfToken;
  next();
}

function verifyCsrfToken(req, res, next) {
  const sent = req.body && req.body._csrf;
  const expected = req.session && req.session.csrfToken;
  if (!sent || !expected || sent !== expected) {
    return res.status(403).render('404', { title: 'Acces refuse' });
  }
  next();
}

module.exports = { ensureCsrfToken, verifyCsrfToken };
