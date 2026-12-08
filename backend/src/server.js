require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

db.init();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/leads', require('./routes/leads'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/opportunities', require('./routes/opportunities'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status === 400 ? 400 : 500).json({ error: err.status === 400 ? 'Invalid JSON body' : 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`ClientSphere API running on http://localhost:${PORT}`));
