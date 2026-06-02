const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');

const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) token = req.cookies['jwt'];
  return token;
};

const initializePassport = () => {
  // Estrategia de registro
  passport.use(
    'register',
    new LocalStrategy(
      { usernameField: 'email', passReqToCallback: true },
      async (req, email, password, done) => {
        try {
          const exists = await User.findOne({ email });
          if (exists) return done(null, false, { message: 'Email already registered' });

          const { first_name, last_name, age, role } = req.body;
          const user = new User({ first_name, last_name, email, age, password, role });
          await user.save();
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // Estrategia de login
  passport.use(
    'login',
    new LocalStrategy(
      { usernameField: 'email' },
      async (email, password, done) => {
        try {
          const user = await User.findOne({ email });
          if (!user) return done(null, false, { message: 'User not found' });
          if (!user.comparePassword(password)) return done(null, false, { message: 'Invalid password' });
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // Estrategia JWT (current)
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
          if (!user) return done(null, false);
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  passport.serializeUser((user, done) => done(null, user._id));
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};

module.exports = initializePassport;
