const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    price: { type: Number, required: true, default: 0 },
    description: { type: String, required: true },
    image: { type: String, default: 'placeholder.jpg' },
});

const Product = mongoose.model('Product', ProductSchema);
module.exports = Product;