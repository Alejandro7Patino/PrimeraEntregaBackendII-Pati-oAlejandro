const User = require('../../models/User');

class UserDAO {
  async getAll() {
    return User.find({}).populate('cart').lean();
  }

  async getById(id) {
    return User.findById(id).populate('cart').lean();
  }

  async getByEmail(email) {
    return User.findOne({ email }).populate('cart').lean();
  }

  async create(data) {
    const user = new User(data);
    await user.save();
    return user.toObject();
  }

  async update(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
  }

  async delete(id) {
    return User.findByIdAndDelete(id).lean();
  }

  // Para poder llamar comparePassword necesitamos el documento completo (no lean)
  async getDocumentByEmail(email) {
    return User.findOne({ email });
  }

  async getDocumentById(id) {
    return User.findById(id);
  }
}

module.exports = new UserDAO();
