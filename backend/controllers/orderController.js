const Order = require('../models/Order');

// @route   POST /api/orders
// @desc    Crear un pedido y simular pago
// @access  Private (Cliente)
const createOrder = async (req, res) => {
    const { cartItems, totalPrice } = req.body;

    if (!cartItems || cartItems.length === 0) {
        return res.status(400).json({ message: 'El carrito está vacío' });
    }

    // 🚩 LÓGICA DE SIMULACIÓN DE PAGO 🚩
    const order = new Order({
        user: req.user._id, // Viene del middleware 'protect'
        orderItems: cartItems,
        totalPrice: totalPrice,
        isPaid: true,       // ✨ SIMULACIÓN: Pago siempre exitoso
        paidAt: Date.now(),
    });

    const createdOrder = await order.save();

    res.status(201).json({
        message: '¡Pago Procesado Exitosamente!', // Mensaje clave
        order: createdOrder,
    });
};

module.exports = { createOrder };