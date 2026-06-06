const productDAO = require('../dao/mongo/ProductDAO');

class ProductRepository {
  async getAll(query, options) {
    return productDAO.getAll(query, options);
  }

  async getById(id) {
    return productDAO.getById(id);
  }

  async create(data) {
    return productDAO.create(data);
  }

  async update(id, data) {
    return productDAO.update(id, data);
  }

  async delete(id) {
    return productDAO.delete(id);
  }
}

module.exports = new ProductRepository();
