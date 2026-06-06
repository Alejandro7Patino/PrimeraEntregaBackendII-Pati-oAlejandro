const cartRepository = require('../repository/CartRepository');
const productRepository = require('../repository/ProductRepository');
const ticketRepository = require('../repository/TicketRepository');
const userDAO = require('../dao/mongo/UserDAO');

class CartService {
  async getCart(cartId) {
    const cart = await cartRepository.getById(cartId);
    if (!cart) throw new Error('Cart not found');
    return cart;
  }

  async addProduct(cartId, productId, quantity = 1) {
    const product = await productRepository.getById(productId);
    if (!product) throw new Error('Product not found');
    if (!product.status) throw new Error('Product is not available');
    return cartRepository.addProduct(cartId, productId, quantity);
  }

  async removeProduct(cartId, productId) {
    return cartRepository.removeProduct(cartId, productId);
  }

  async updateQuantity(cartId, productId, quantity) {
    if (quantity < 1) throw new Error('Quantity must be at least 1');
    return cartRepository.updateProductQuantity(cartId, productId, quantity);
  }

  async clearCart(cartId) {
    return cartRepository.clearCart(cartId);
  }

  /**
   * Lógica de compra:
   * 1. Verifica stock de cada producto.
   * 2. Procesa los que tienen stock suficiente.
   * 3. Genera un Ticket con los productos comprados.
   * 4. Deja en el carrito solo los que NO se pudieron procesar.
   */
  async purchase(cartId, purchaserEmail) {
    const cart = await cartRepository.getById(cartId);
    if (!cart) throw new Error('Cart not found');
    if (!cart.products.length) throw new Error('Cart is empty');

    const purchased = [];
    const notProcessed = [];
    let totalAmount = 0;

    for (const item of cart.products) {
      const product = await productRepository.getById(item.product._id || item.product);
      if (!product) { notProcessed.push(item); continue; }

      if (product.stock >= item.quantity) {
        // Descontar stock
        await productRepository.update(product._id, { stock: product.stock - item.quantity });
        purchased.push({
          product: product._id,
          quantity: item.quantity,
          price:    product.price,
        });
        totalAmount += product.price * item.quantity;
      } else {
        notProcessed.push(item);
      }
    }

    let ticket = null;
    if (purchased.length > 0) {
      ticket = await ticketRepository.create({
        amount:    totalAmount,
        purchaser: purchaserEmail,
        products:  purchased,
      });
    }

    // Actualizar el carrito con los productos no procesados
    const Cart = require('../models/Cart');
    await Cart.findByIdAndUpdate(cartId, {
      products: notProcessed.map(i => ({
        product:  i.product._id || i.product,
        quantity: i.quantity,
      })),
    });

    return { ticket, notProcessed };
  }
}

module.exports = new CartService();
