const productRepository = require('../repository/ProductRepository');

const getAll = async (req, res) => {
  try {
    const { limit, page, sort, category, status } = req.query;
    const query = {};
    if (category) query.category = category;
    if (status !== undefined) query.status = status === 'true';
    const result = await productRepository.getAll(query, { limit: +limit || 10, page: +page || 1, sort });
    res.json({ status: 'success', payload: result });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const product = await productRepository.getById(req.params.pid);
    if (!product) return res.status(404).json({ status: 'error', error: 'Product not found' });
    res.json({ status: 'success', payload: product });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const create = async (req, res) => {
  try {
    // El owner es el email del admin que lo crea
    const product = await productRepository.create({ ...req.body, owner: req.user.email });
    res.status(201).json({ status: 'success', payload: product });
  } catch (err) {
    const status = err.code === 11000 ? 400 : 500;
    res.status(status).json({ status: 'error', error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const product = await productRepository.update(req.params.pid, req.body);
    if (!product) return res.status(404).json({ status: 'error', error: 'Product not found' });
    res.json({ status: 'success', payload: product });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const product = await productRepository.delete(req.params.pid);
    if (!product) return res.status(404).json({ status: 'error', error: 'Product not found' });
    res.json({ status: 'success', message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
