const Cart = require('../../models/Cart');

class CartDAO {
  async getById(id) {
    return Cart.findById(id).populate('products.product').lean();
  }

  async create() {
    const cart = new Cart({ products: [] });
    await cart.save();
    return cart.toObject();
  }

  async addProduct(cartId, productId, quantity = 1) {
    const cart = await Cart.findById(cartId);
    if (!cart) return null;
    const item = cart.products.find(p => p.product.toString() === productId.toString());
    if (item) {
      item.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }
    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }

  async removeProduct(cartId, productId) {
    return Cart.findByIdAndUpdate(
      cartId,
      { $pull: { products: { product: productId } } },
      { new: true }
    ).populate('products.product').lean();
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const cart = await Cart.findById(cartId);
    if (!cart) return null;
    const item = cart.products.find(p => p.product.toString() === productId.toString());
    if (!item) return null;
    item.quantity = quantity;
    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }

  async clearCart(cartId) {
    return Cart.findByIdAndUpdate(cartId, { products: [] }, { new: true }).lean();
  }
}

module.exports = new CartDAO();
