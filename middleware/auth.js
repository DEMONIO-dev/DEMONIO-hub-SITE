// Protege les routes admin: redirige vers le login si la session n'est pas authentifiee.
function requireAdminAuth(adminPath) {
  return function (req, res, next) {
    if (req.session && req.session.isAdmin) {
      return next();
    }
    return res.redirect(adminPath + '/login');
  };
}

module.exports = { requireAdminAuth };
