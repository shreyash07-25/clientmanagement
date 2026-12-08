const crud = require('../controllers/crud');
module.exports = require('./makeRouter')(crud('contacts', [
  { key: 'name', required: true },
  { key: 'email', type: 'email', required: true },
  { key: 'phone' },
  { key: 'company' },
]));
