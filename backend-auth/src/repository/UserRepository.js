const userDAO = require('../dao/mongo/UserDAO');
const UserDTO = require('../dto/UserDTO');

class UserRepository {
  async getAll() {
    const users = await userDAO.getAll();
    return users.map(u => new UserDTO(u));
  }

  async getById(id) {
    const user = await userDAO.getById(id);
    if (!user) return null;
    return new UserDTO(user);
  }

  async getByEmail(email) {
    const user = await userDAO.getByEmail(email);
    if (!user) return null;
    return new UserDTO(user);
  }

  // Devuelve el documento completo (con métodos de instancia) para login/registro
  async getDocumentByEmail(email) {
    return userDAO.getDocumentByEmail(email);
  }

  async getDocumentById(id) {
    return userDAO.getDocumentById(id);
  }

  async create(data) {
    const user = await userDAO.create(data);
    return new UserDTO(user);
  }

  async update(id, data) {
    const user = await userDAO.update(id, data);
    if (!user) return null;
    return new UserDTO(user);
  }

  async delete(id) {
    return userDAO.delete(id);
  }
}

module.exports = new UserRepository();
