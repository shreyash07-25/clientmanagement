const { Router } = require('express');
const auth = require('../controllers/auth');
const r = Router();
r.post('/register', auth.register);
r.post('/login', auth.login);
module.exports = r;
