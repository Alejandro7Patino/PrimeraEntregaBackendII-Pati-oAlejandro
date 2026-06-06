const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repository/UserRepository');
const cartRepository = require('../repository/CartRepository');
const { sendPasswordResetEmail } = require('../utils/mailer');

class SessionsService {
  /**
   * Genera un JWT para el usuario.
   */
  generateToken(user) {
    return jwt.sign(
      { _id: user._id || user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
  }

  /**
   * Registra un nuevo usuario, crea su carrito y lo vincula.
   */
  async register(data) {
    const existing = await userRepository.getByEmail(data.email);
    if (existing) throw new Error('Email already registered');

    const cart = await cartRepository.create();
    const user = await userRepository.create({ ...data, cart: cart._id });
    return user;
  }

  /**
   * Inicia el flujo de recuperación: genera token, lo guarda y envía el email.
   */
  async requestPasswordReset(email) {
    const userDoc = await userRepository.getDocumentByEmail(email);
    if (!userDoc) throw new Error('User not found');

    const token = uuidv4();
    userDoc.resetToken = token;
    userDoc.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hora
    await userDoc.save();

    await sendPasswordResetEmail(email, token);
  }

  /**
   * Resetea la contraseña validando token, expiración y que no sea igual a la anterior.
   */
  async resetPassword(token, newPassword) {
    // Buscamos el usuario con ese token no expirado
    const User = require('../models/User');
    const userDoc = await User.findOne({
      resetToken: token,
      resetTokenExpires: { $gt: new Date() },
    });

    if (!userDoc) throw new Error('Token inválido o expirado');

    // Evitar reutilizar la misma contraseña
    if (bcrypt.compareSync(newPassword, userDoc.password)) {
      throw new Error('La nueva contraseña no puede ser igual a la anterior');
    }

    userDoc.password = newPassword;          // el pre-save hook la hashea
    userDoc.resetToken = null;
    userDoc.resetTokenExpires = null;
    await userDoc.save();
  }
}

module.exports = new SessionsService();
