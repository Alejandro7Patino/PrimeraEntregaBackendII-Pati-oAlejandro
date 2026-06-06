const sessionsService = require('../services/sessions.service');
const UserDTO = require('../dto/UserDTO');

// POST /api/sessions/register
const register = async (req, res) => {
  try {
    const user = await sessionsService.register(req.body);
    res.status(201).json({ status: 'success', payload: user });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

// POST /api/sessions/login  (Passport ya autentica, req.user viene populado)
const login = (req, res) => {
  const token = sessionsService.generateToken(req.user);
  res
    .cookie('jwt', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
    .json({ status: 'success', token });
};

// GET /api/sessions/current — devuelve DTO sin datos sensibles
const current = (req, res) => {
  res.json({ status: 'success', payload: new UserDTO(req.user) });
};

// POST /api/sessions/logout
const logout = (req, res) => {
  res.clearCookie('jwt').json({ status: 'success', message: 'Logged out' });
};

// POST /api/sessions/forgot-password
const forgotPassword = async (req, res) => {
  try {
    await sessionsService.requestPasswordReset(req.body.email);
    res.json({ status: 'success', message: 'Recovery email sent' });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

// POST /api/sessions/reset-password
const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    await sessionsService.resetPassword(token, password);
    res.json({ status: 'success', message: 'Password updated successfully' });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

module.exports = { register, login, current, logout, forgotPassword, resetPassword };
