const passport = require('passport');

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

const authorization = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ status: 'error', error: 'Unauthorized' });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ status: 'error', error: 'Forbidden: insufficient permissions' });
  }
  next();
};

module.exports = { passportCall, authorization };
