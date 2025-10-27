const express = require('express');
const { getProducts, createProduct } = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getProducts)
                 .post(protect, admin, createProduct); // Admin puede crear productos

module.exports = router;