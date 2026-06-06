const cartDAO = require('../dao/mongo/CartDAO');

class CartRepository {
  async getById(id) {
    return cartDAO.getById(id);
  }

  async create() {
    return cartDAO.create();
  }

  async addProduct(cartId, productId, quantity) {
    return cartDAO.addProduct(cartId, productId, quantity);
  }

  async removeProduct(cartId, productId) {
    return cartDAO.removeProduct(cartId, productId);
  }

  async updateProductQuantity(cartId, productId, quantity) {
    return cartDAO.updateProductQuantity(cartId, productId, quantity);
  }

  async clearCart(cartId) {
    return cartDAO.clearCart(cartId);
  }
}

module.exports = new CartRepository();
