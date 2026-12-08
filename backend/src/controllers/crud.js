const db = require('../db');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validates the request body against the field list and returns a clean record.
function build(fields, body) {
  const rec = {};
  for (const f of fields) {
    let v = body[f.key];
    if (v === undefined || v === null || String(v).trim() === '') {
      if (f.required) return { error: `${f.key} is required` };
      v = f.default ?? '';
    }
    if (typeof v === 'string') v = v.trim();
    if (f.type === 'email' && !EMAIL.test(v)) return { error: 'Invalid email address' };
    if (f.type === 'number') {
      v = Number(v);
      if (Number.isNaN(v) || v < 0) return { error: `${f.key} must be a positive number` };
    }
    if (f.options && !f.options.includes(v)) return { error: `${f.key} must be one of: ${f.options.join(', ')}` };
    rec[f.key] = v;
  }
  return { rec };
}

module.exports = (name, fields) => ({
  list: (req, res) => res.json(db.all(name)),

  create(req, res) {
    const { rec, error } = build(fields, req.body || {});
    if (error) return res.status(400).json({ error });
    const row = { id: db.newId(), ...rec, createdAt: new Date().toISOString() };
    db.save(name, [...db.all(name), row]);
    res.status(201).json(row);
  },

  remove(req, res) {
    const rows = db.all(name);
    if (!rows.some((r) => r.id === req.params.id)) return res.status(404).json({ error: 'Record not found' });
    db.save(name, rows.filter((r) => r.id !== req.params.id));
    res.json({ success: true });
  },

  // Dedicated POST handler for changing one field (e.g. status, stage) - no PUT/PATCH used.
  setField: (key, options) => (req, res) => {
    const value = req.body && req.body[key];
    if (!options.includes(value)) return res.status(400).json({ error: `${key} must be one of: ${options.join(', ')}` });
    const rows = db.all(name);
    const row = rows.find((r) => r.id === req.params.id);
    if (!row) return res.status(404).json({ error: 'Record not found' });
    row[key] = value;
    db.save(name, rows);
    res.json(row);
  },
});
