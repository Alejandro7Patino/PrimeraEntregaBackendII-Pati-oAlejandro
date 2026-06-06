require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const initializePassport = require('./config/passport.config');

const sessionsRouter  = require('./routes/sessions.router');
const usersRouter     = require('./routes/users.router');
const productsRouter  = require('./routes/products.router');
const cartsRouter     = require('./routes/carts.router');

const app = express();

// ── Middlewares globales ────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

// ── Rutas ───────────────────────────────────────────────────────────────────
app.use('/api/sessions', sessionsRouter);
app.use('/api/users',    usersRouter);
app.use('/api/products', productsRouter);
app.use('/api/carts',    cartsRouter);

// ── Error handler global ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ status: 'error', error: err.message });
});

// ── Conexión a DB y arranque ────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connected');
    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => console.log(`🚀  Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌  DB connection error:', err.message);
    process.exit(1);
  });

module.exports = app;
