const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const path = require('path');

const env = require('./config/env');
const { generalLimiter } = require('./middleware/rateLimiter');
const pagesRouter = require('./routes/pages');
const createAdminRouter = require('./routes/admin');

const app = express();

if (env.trustProxy) {
  app.set('trust proxy', 1);
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Securite de base ---
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:'],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'none'"],
    },
  },
  referrerPolicy: { policy: 'no-referrer' },
}));
app.use(generalLimiter);

app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(express.json({ limit: '100kb' }));

app.use(session({
  name: 'demonio.sid',
  secret: env.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProd,
    maxAge: 1000 * 60 * 60 * 2, // 2 heures
  },
}));

app.use('/public', express.static(path.join(__dirname, 'public'), { maxAge: '1d' }));

// robots.txt générique : on ne mentionne jamais le chemin admin nulle part.
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send('User-agent: *\nDisallow:\n');
});

// --- Routes publiques ---
app.use('/', pagesRouter);

// --- Route admin, chemin secret defini via .env (ADMIN_PATH) ---
app.use(env.adminPath, createAdminRouter());

// --- 404 ---
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page introuvable - DEMONIO' });
});

// --- Gestion d'erreurs generique (ne jamais exposer la stack trace au client) ---
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('404', { title: 'Erreur - DEMONIO' });
});

app.listen(env.port, () => {
  console.log(`DEMONIO Hub en ecoute sur http://localhost:${env.port}`);
});
