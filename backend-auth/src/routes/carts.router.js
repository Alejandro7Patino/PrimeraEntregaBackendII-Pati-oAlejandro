const { Router } = require('express');
const { passportCall, authorization, cartOwner } = require('../middlewares/auth.middleware');
const {
  getCart,
  addProduct,
  removeProduct,
  updateQuantity,
  clearCart,
  purchase,
} = require('../controllers/carts.controller');

const router = Router();

// Todos los endpoints de carrito requieren JWT
router.use(passportCall('jwt'));

// GET /api/carts/:cid — admin puede ver cualquier carrito; user solo el suyo
router.get('/:cid', getCart);

// Los siguientes endpoints son exclusivos del usuario dueño del carrito
// Solo el rol 'user' puede agregar productos a su carrito
router.post('/:cid/product/:pid', authorization('user'), cartOwner, addProduct);
router.delete('/:cid/product/:pid', authorization('user'), cartOwner, removeProduct);
router.put('/:cid/product/:pid',   authorization('user'), cartOwner, updateQuantity);
router.delete('/:cid',             authorization('user'), cartOwner, clearCart);

// POST /api/carts/:cid/purchase — finalizar compra (solo usuarios)
router.post('/:cid/purchase', authorization('user'), cartOwner, purchase);

module.exports = router;
