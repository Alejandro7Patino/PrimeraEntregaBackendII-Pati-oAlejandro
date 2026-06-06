/**
 * UserDTO — expone solo información no sensible del usuario.
 * Se usa en /api/sessions/current y en respuestas públicas.
 */
class UserDTO {
  constructor(user) {
    this.id         = user._id;
    this.first_name = user.first_name;
    this.last_name  = user.last_name;
    this.email      = user.email;
    this.age        = user.age;
    this.role       = user.role;
    this.cart       = user.cart ?? null;
    // ⚠️  password, __v y tokens de recuperación quedan FUERA
  }
}

module.exports = UserDTO;
