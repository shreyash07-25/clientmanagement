const crud = require('../controllers/crud');
const STATUSES = ['Pending', 'Completed'];
const c = crud('activities', [
  { key: 'title', required: true },
  { key: 'description' },
  { key: 'dueDate', required: true },
  { key: 'status', options: STATUSES, default: 'Pending' },
]);
const router = require('./makeRouter')(c);
router.post('/:id/status', c.setField('status', STATUSES));
module.exports = router;
