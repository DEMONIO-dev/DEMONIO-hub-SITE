const express = require('express');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const { requireAdminAuth } = require('../middleware/auth');
const { ensureCsrfToken, verifyCsrfToken } = require('../middleware/csrf');
const { loginLimiter } = require('../middleware/rateLimiter');
const env = require('../config/env');

const ADMIN_FILE = path.join(__dirname, '..', 'data', 'admin.json');
const CONTENT_FILE = path.join(__dirname, '..', 'data', 'content.json');

function loadAdmin() {
  if (!fs.existsSync(ADMIN_FILE)) return null;
  return JSON.parse(fs.readFileSync(ADMIN_FILE, 'utf8'));
}

function loadContent() {
  return JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf8'));
}

function saveContent(content) {
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(content, null, 2));
}

function createAdminRouter() {
  const router = express.Router();
  router.use(ensureCsrfToken);

  // --- Connexion ---
  router.get('/login', (req, res) => {
    if (req.session.isAdmin) return res.redirect(env.adminPath + '/');
    res.render('admin/login', { title: 'Connexion admin', error: null });
  });

  router.post('/login', loginLimiter, verifyCsrfToken, async (req, res) => {
    const admin = loadAdmin();
    const { username, password } = req.body;

    if (!admin) {
      return res.status(500).render('admin/login', {
        title: 'Connexion admin',
        error: "Aucun compte admin n'existe. Lance d'abord: npm run create-admin",
      });
    }

    const validUsername = typeof username === 'string' && username === admin.username;
    const validPassword = typeof password === 'string' && await bcrypt.compare(password, admin.passwordHash);

    // On compare toujours les deux, meme si le nom d'utilisateur est deja faux,
    // pour ne pas laisser un attaquant deviner lequel des deux est incorrect via le timing.
    if (!validUsername || !validPassword) {
      return res.status(401).render('admin/login', {
        title: 'Connexion admin',
        error: 'Identifiants incorrects.',
      });
    }

    req.session.regenerate((err) => {
      if (err) return res.status(500).render('admin/login', { title: 'Connexion admin', error: 'Erreur serveur, reessaie.' });
      req.session.isAdmin = true;
      req.session.adminUser = admin.username;
      res.redirect(env.adminPath + '/');
    });
  });

  router.post('/logout', requireAdminAuth(env.adminPath), verifyCsrfToken, (req, res) => {
    req.session.destroy(() => {
      res.redirect(env.adminPath + '/login');
    });
  });

  // --- Tableau de bord (protege) ---
  router.get('/', requireAdminAuth(env.adminPath), (req, res) => {
    res.render('admin/dashboard', {
      title: 'Panneau admin - DEMONIO',
      content: loadContent(),
      saved: req.query.saved === '1',
    });
  });

  router.post('/content', requireAdminAuth(env.adminPath), verifyCsrfToken, (req, res) => {
    const current = loadContent();
    const body = req.body;

    current.siteName = (body.siteName || current.siteName).trim();
    current.heroTitle = (body.heroTitle || current.heroTitle).trim();
    current.heroSubtitle = (body.heroSubtitle || current.heroSubtitle).trim();
    current.announcementEnabled = body.announcementEnabled === 'on';
    current.announcementText = (body.announcementText || '').trim();
    current.aboutText = (body.aboutText || current.aboutText).trim();
    current.contactEmail = (body.contactEmail || '').trim();
    current.contactTelegram = (body.contactTelegram || '').trim();
    current.contactGithub = (body.contactGithub || '').trim();

    for (const key of Object.keys(current.tools)) {
      current.tools[key].enabled = body['tool_' + key] === 'on';
    }

    saveContent(current);
    res.redirect(env.adminPath + '/?saved=1');
  });

  return router;
}

module.exports = createAdminRouter;
