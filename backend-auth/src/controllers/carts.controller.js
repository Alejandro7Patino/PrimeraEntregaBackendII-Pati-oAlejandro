const cartService = require('../services/cart.service');

const getCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.params.cid);
    res.json({ status: 'success', payload: cart });
  } catch (err) {
    res.status(404).json({ status: 'error', error: err.message });
  }
};

const addProduct = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const quantity = req.body.quantity || 1;
    const cart = await cartService.addProduct(cid, pid, quantity);
    res.json({ status: 'success', payload: cart });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

const removeProduct = async (req, res) => {
  try {
    const cart = await cartService.removeProduct(req.params.cid, req.params.pid);
    res.json({ status: 'success', payload: cart });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

const updateQuantity = async (req, res) => {
  try {
    const cart = await cartService.updateQuantity(req.params.cid, req.params.pid, req.body.quantity);
    res.json({ status: 'success', payload: cart });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

const clearCart = async (req, res) => {
  try {
    await cartService.clearCart(req.params.cid);
    res.json({ status: 'success', message: 'Cart cleared' });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

const purchase = async (req, res) => {
  try {
    const result = await cartService.purchase(req.params.cid, req.user.email);
    res.json({ status: 'success', payload: result });
  } catch (err) {
    res.status(400).json({ status: 'error', error: err.message });
  }
};

module.exports = { getCart, addProduct, removeProduct, updateQuantity, clearCart, purchase };
