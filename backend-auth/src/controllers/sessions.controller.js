const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  res.status(201).json({ status: 'success', message: 'User registered', payload: req.user });
};

const login = async (req, res) => {
  const user = req.user;
  const token = jwt.sign(
    { _id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  res
    .cookie('jwt', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
    .json({ status: 'success', token });
};

const current = (req, res) => {
  const { password, ...safeUser } = req.user.toObject();
  res.json({ status: 'success', payload: safeUser });
};

const logout = (req, res) => {
  res.clearCookie('jwt').json({ status: 'success', message: 'Logged out' });
};

module.exports = { register, login, current, logout };
