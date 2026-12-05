require('dotenv').config();

function required(name, fallback) {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Variable d'environnement manquante: ${name}`);
  }
  return value;
}

module.exports = {
  port: parseInt(process.env.PORT || '3000', 10),
  isProd: process.env.NODE_ENV === 'production',
  sessionSecret: required('SESSION_SECRET', 'dev-only-secret-change-me'),
  adminPath: '/' + (process.env.ADMIN_PATH || 'panel-7q3f9zk2').replace(/^\/+/, ''),
  trustProxy: process.env.TRUST_PROXY === 'true',
};
