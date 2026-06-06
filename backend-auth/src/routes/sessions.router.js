const { Router } = require('express');
const { passportCall } = require('../middlewares/auth.middleware');
const {
  register,
  login,
  current,
  logout,
  forgotPassword,
  resetPassword,
} = require('../controllers/sessions.controller');

const router = Router();

// POST /api/sessions/register
router.post('/register', register);

// POST /api/sessions/login  — Passport valida credenciales
router.post('/login', passportCall('login'), login);

// GET /api/sessions/current — requiere JWT válido, devuelve UserDTO
router.get('/current', passportCall('jwt'), current);

// POST /api/sessions/logout
router.post('/logout', logout);

// POST /api/sessions/forgot-password  — solicitar recuperación
router.post('/forgot-password', forgotPassword);

// POST /api/sessions/reset-password  — establecer nueva contraseña
router.post('/reset-password', resetPassword);

module.exports = router;
