// Cree ou met a jour le compte admin (username + mot de passe hache avec bcrypt).
// Usage: node scripts/create-admin.js
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const bcrypt = require('bcryptjs');

const ADMIN_FILE = path.join(__dirname, '..', 'data', 'admin.json');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    if (!hidden) {
      rl.question(question, resolve);
      return;
    }
    // Saisie masquee pour le mot de passe.
    const stdin = process.stdin;
    process.stdout.write(question);
    let value = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = (char) => {
      char = char.toString('utf8');
      if (char === '\n' || char === '\r' || char === '\u0004') {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value);
        return;
      }
      if (char === '\u0003') { process.exit(1); }
      if (char === '\u007f') { value = value.slice(0, -1); return; }
      value += char;
    };
    stdin.on('data', onData);
  });
}

async function main() {
  console.log('--- Creation du compte admin DEMONIO ---');
  const username = (await ask('Nom d\'utilisateur admin: ')).trim();
  const password = await ask('Mot de passe (saisie masquee): ', { hidden: true });

  if (!username || username.length < 3) {
    console.error('Nom d\'utilisateur trop court (3 caracteres minimum).');
    process.exit(1);
  }
  if (!password || password.length < 12) {
    console.error('Mot de passe trop court: utilise au moins 12 caracteres, avec chiffres et symboles.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const data = { username, passwordHash, updatedAt: new Date().toISOString() };
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(data, null, 2));
  console.log(`Compte admin enregistre dans ${ADMIN_FILE}`);
  console.log('Ce fichier ne doit jamais etre commit ni partage (deja ignore par .gitignore).');
  rl.close();
}

main();
