const User = require('../models/User');
const bcrypt = require('bcrypt');

const getAll = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }).populate('cart');
    res.json({ status: 'success', payload: users });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.uid, { password: 0 }).populate('cart');
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', payload: user });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;
    const user = new User({ first_name, last_name, email, age, password, role });
    await user.save();
    const { password: _, ...safeUser } = user.toObject();
    res.status(201).json({ status: 'success', payload: safeUser });
  } catch (err) {
    const status = err.code === 11000 ? 400 : 500;
    res.status(status).json({ status: 'error', error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    if (password) rest.password = bcrypt.hashSync(password, 10);

    const user = await User.findByIdAndUpdate(req.params.uid, rest, {
      new: true,
      runValidators: true,
      projection: { password: 0 },
    });
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', payload: user });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.uid);
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
