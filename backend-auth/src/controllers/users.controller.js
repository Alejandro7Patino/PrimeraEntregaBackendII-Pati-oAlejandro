const userRepository = require('../repository/UserRepository');
const bcrypt = require('bcrypt');

const getAll = async (req, res) => {
  try {
    const users = await userRepository.getAll();
    res.json({ status: 'success', payload: users });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const user = await userRepository.getById(req.params.uid);
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', payload: user });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const user = await userRepository.create(req.body);
    res.status(201).json({ status: 'success', payload: user });
  } catch (err) {
    const status = err.code === 11000 ? 400 : 500;
    res.status(status).json({ status: 'error', error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    if (password) rest.password = bcrypt.hashSync(password, 10);
    const user = await userRepository.update(req.params.uid, rest);
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', payload: user });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const user = await userRepository.delete(req.params.uid);
    if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
    res.json({ status: 'success', message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
