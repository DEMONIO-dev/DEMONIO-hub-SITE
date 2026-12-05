const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const CONTENT_FILE = path.join(__dirname, '..', 'data', 'content.json');

function loadContent() {
  return JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf8'));
}

// Rend "content" (texte editable depuis l'admin) disponible a toutes les vues publiques.
router.use((req, res, next) => {
  res.locals.content = loadContent();
  next();
});

router.get('/', (req, res) => {
  res.render('index', { title: 'DEMONIO - Outils web gratuits' });
});

router.get('/outils', (req, res) => {
  res.render('tools', { title: 'Outils - DEMONIO' });
});

router.get('/outils/mot-de-passe', (req, res) => {
  res.render('tool-password', { title: 'Generateur de mot de passe - DEMONIO' });
});

router.get('/outils/json-formatter', (req, res) => {
  res.render('tool-json', { title: 'JSON Formatter - DEMONIO' });
});

router.get('/outils/texte', (req, res) => {
  res.render('tool-text', { title: 'Boite a outils texte - DEMONIO' });
});

router.get('/outils/convertisseur', (req, res) => {
  res.render('tool-converter', { title: 'Convertisseur d\'unites - DEMONIO' });
});

router.get('/outils/base64', (req, res) => {
  res.render('tool-base64', { title: 'Base64 / URL - DEMONIO' });
});

router.get('/a-propos', (req, res) => {
  res.render('about', { title: 'A propos - DEMONIO' });
});

router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact - DEMONIO' });
});

module.exports = router;
