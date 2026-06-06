const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  code:        { type: String, required: true, unique: true },
  stock:       { type: Number, required: true, default: 0 },
  category:    { type: String, required: true },
  thumbnails:  { type: [String], default: [] },
  status:      { type: Boolean, default: true },
  owner:       { type: String, default: 'admin' },   // email del dueño
});

module.exports = mongoose.model('Product', productSchema);
