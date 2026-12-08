const crypto = require('crypto');
const hash = (pw, salt = crypto.randomBytes(8).toString('hex')) =>
  `${salt}:${crypto.scryptSync(pw, salt, 32).toString('hex')}`;
const verify = (pw, stored) => hash(pw, stored.split(':')[0]) === stored;
module.exports = { hash, verify };
