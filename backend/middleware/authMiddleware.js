const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware para proteger rutas (verifica token y adjunta usuario a req)
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'No autorizado, token fallido' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'No autorizado, no hay token' });
    }
};

// Middleware para restringir a Admin
const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next(); // Es admin, puede continuar
    } else {
        res.status(403).json({ message: 'No autorizado, se requiere rol de Admin' });
    }
};

module.exports = { protect, admin };