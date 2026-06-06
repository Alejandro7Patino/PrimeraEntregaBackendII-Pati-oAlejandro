const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,   // App Password de Google
  },
});

/**
 * Envía el correo de recuperación de contraseña.
 * @param {string} to       - Email del destinatario
 * @param {string} token    - Token UUID para el reset
 */
const sendPasswordResetEmail = async (to, token) => {
  const resetUrl = `${process.env.APP_URL}/api/sessions/reset-password?token=${token}`;

  await transporter.sendMail({
    from: `"Soporte Ecommerce" <${process.env.MAIL_USER}>`,
    to,
    subject: 'Recuperación de contraseña',
    html: `
      <h2>Recuperación de contraseña</h2>
      <p>Recibimos una solicitud para restablecer tu contraseña.</p>
      <p>Este enlace expirará en <strong>1 hora</strong>.</p>
      <a
        href="${resetUrl}"
        style="
          display:inline-block;
          padding:12px 24px;
          background:#4f46e5;
          color:#fff;
          border-radius:6px;
          text-decoration:none;
          font-weight:bold;
        "
      >
        Restablecer contraseña
      </a>
      <p>Si no solicitaste este cambio, ignorá este mensaje.</p>
    `,
  });
};

module.exports = { sendPasswordResetEmail };
