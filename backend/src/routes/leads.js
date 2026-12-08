const crud = require('../controllers/crud');
module.exports = require('./makeRouter')(crud('leads', [
  { key: 'name', required: true },
  { key: 'email', type: 'email', required: true },
  { key: 'phone' },
  { key: 'company' },
  { key: 'status', options: ['New', 'Contacted', 'Qualified', 'Lost'], default: 'New' },
  { key: 'source', options: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Event'], default: 'Website' },
]));
