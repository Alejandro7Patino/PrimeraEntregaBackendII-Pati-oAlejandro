const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');

// Extrae el JWT desde la cookie httpOnly
const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) token = req.cookies['jwt'];
  return token;
};

const initializePassport = () => {
  // ── Estrategia login ─────────────────────────────────────────────────────
  passport.use(
    'login',
    new LocalStrategy(
      { usernameField: 'email' },
      async (email, password, done) => {
        try {
          const user = await User.findOne({ email }).populate('cart');
          if (!user) return done(null, false, { message: 'User not found' });
          if (!user.comparePassword(password)) return done(null, false, { message: 'Invalid password' });
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // ── Estrategia JWT (current) ─────────────────────────────────────────────
  passport.use(
    'jwt',
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([
          cookieExtractor,
          ExtractJwt.fromAuthHeaderAsBearerToken(),
        ]),
        secretOrKey: process.env.JWT_SECRET,
      },
      async (payload, done) => {
        try {
          const user = await User.findById(payload._id).populate('cart');
          if (!user) return done(null, false, { message: 'Token inválido' });
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );
};

module.exports = initializePassport;
