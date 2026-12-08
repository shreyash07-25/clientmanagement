const crud = require('../controllers/crud');
const STAGES = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const c = crud('opportunities', [
  { key: 'name', required: true },
  { key: 'company', required: true },
  { key: 'value', type: 'number', required: true },
  { key: 'stage', options: STAGES, default: 'Prospecting' },
  { key: 'closeDate' },
]);
const router = require('./makeRouter')(c);
router.post('/:id/stage', c.setField('stage', STAGES));
module.exports = router;
