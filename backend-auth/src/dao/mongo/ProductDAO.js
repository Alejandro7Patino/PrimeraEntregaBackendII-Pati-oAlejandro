const Product = require('../../models/Product');

class ProductDAO {
  async getAll(query = {}, options = {}) {
    const { limit = 10, page = 1, sort } = options;
    const skip = (page - 1) * limit;
    const sortObj = sort ? { price: sort === 'asc' ? 1 : -1 } : {};
    const products = await Product.find(query).sort(sortObj).skip(skip).limit(limit).lean();
    const total = await Product.countDocuments(query);
    return { products, total, page, totalPages: Math.ceil(total / limit) };
  }

  async getById(id) {
    return Product.findById(id).lean();
  }

  async create(data) {
    const product = new Product(data);
    await product.save();
    return product.toObject();
  }

  async update(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
  }

  async delete(id) {
    return Product.findByIdAndDelete(id).lean();
  }
}

module.exports = new ProductDAO();
