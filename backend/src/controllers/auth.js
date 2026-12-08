const crypto = require('crypto');
const db = require('../db');
const { hash, verify } = require('../hash');

const session = (user) => ({
  token: crypto.randomBytes(16).toString('hex'),
  user: { id: user.id, name: user.name, email: user.email },
});

exports.register = (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email address' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
  const users = db.all('users');
  if (users.some((u) => u.email === email.toLowerCase())) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: db.newId(), name: name.trim(), email: email.toLowerCase(), password: hash(password) };
  db.save('users', [...users, user]);
  res.status(201).json(session(user));
};

exports.login = (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });
  const user = db.all('users').find((u) => u.email === email.toLowerCase());
  if (!user || !verify(password, user.password)) return res.status(401).json({ error: 'Invalid email or password' });
  res.json(session(user));
};
