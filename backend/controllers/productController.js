const Product = require('../models/Product');

// @route   GET /api/products
// @desc    Obtener todos los productos (Público)
const getProducts = async (req, res) => {
    const products = await Product.find({});
    res.json(products);
};

// @route   POST /api/products
// @desc    Crear un producto (Privado/Admin)
const createProduct = async (req, res) => {
    // Implementación sencilla. En un proyecto real, se validaría más.
    const product = new Product({
        name: req.body.name || 'Producto de ejemplo',
        price: req.body.price || 0,
        description: req.body.description || 'Descripción del producto',
        image: req.body.image || 'placeholder.jpg',
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

module.exports = { getProducts, createProduct };