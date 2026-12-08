const { Router } = require('express');
const r = Router();
r.get('/stats', require('../controllers/dashboard').stats);
module.exports = r;
