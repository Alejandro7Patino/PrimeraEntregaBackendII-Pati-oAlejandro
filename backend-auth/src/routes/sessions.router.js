const { Router } = require('express');
const { passportCall } = require('../middlewares/auth.middleware');
const { register, login, current, logout } = require('../controllers/sessions.controller');

const router = Router();

// POST /api/sessions/register
router.post('/register', passportCall('register'), register);

// POST /api/sessions/login
router.post('/login', passportCall('login'), login);

// GET /api/sessions/current — requiere JWT válido
router.get('/current', passportCall('jwt'), current);

// POST /api/sessions/logout
router.post('/logout', logout);

module.exports = router;
