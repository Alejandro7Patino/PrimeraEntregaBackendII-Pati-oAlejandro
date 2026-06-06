const passport = require('passport');

/**
 * Wrapper de passport.authenticate que devuelve JSON en lugar de redirigir.
 */
const passportCall = (strategy) => (req, res, next) => {
  passport.authenticate(strategy, { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({
        status: 'error',
        error: info?.message || 'Unauthorized',
      });
    }
    req.user = user;
    next();
  })(req, res, next);
};

/**
 * Middleware de autorización por rol.
 * Uso: authorization('admin') | authorization('admin', 'user')
 */
const authorization = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ status: 'error', error: 'Unauthorized' });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ status: 'error', error: 'Forbidden: insufficient permissions' });
  }
  next();
};

/**
 * Verifica que el carrito del request pertenece al usuario logueado.
 * Protege que un usuario opere sobre el carrito de otro.
 */
const cartOwner = (req, res, next) => {
  const userCartId = req.user.cart?._id?.toString() || req.user.cart?.toString();
  if (!userCartId || userCartId !== req.params.cid) {
    return res.status(403).json({ status: 'error', error: 'Forbidden: not your cart' });
  }
  next();
};

module.exports = { passportCall, authorization, cartOwner };
