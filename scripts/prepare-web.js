const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of ['index.html']) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
console.log('Prepared Capacitor web assets in www/');
