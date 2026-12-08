const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const seed = require('./seed');

const DIR = path.join(__dirname, '..', 'data');
const file = (name) => path.join(DIR, `${name}.json`);

function init() {
  fs.mkdirSync(DIR, { recursive: true });
  for (const [name, rows] of Object.entries(seed)) {
    if (!fs.existsSync(file(name))) fs.writeFileSync(file(name), JSON.stringify(rows, null, 2));
  }
}
const all = (name) => JSON.parse(fs.readFileSync(file(name), 'utf8'));
const save = (name, rows) => fs.writeFileSync(file(name), JSON.stringify(rows, null, 2));
const newId = () => crypto.randomUUID();

module.exports = { init, all, save, newId };
