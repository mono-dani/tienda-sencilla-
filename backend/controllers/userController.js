const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @route   POST /api/users/login
// @desc    Autenticar usuario y obtener token
const authUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            email: user.email,
            role: user.role, // <-- CLAVE: Envía el rol para la redirección
            token: generateToken(user._id, user.role),
        });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas' });
    }
};

// @route   POST /api/users/register
// @desc    Registrar un nuevo cliente (role: 'client' por defecto)
const registerUser = async (req, res) => {
    const { email, password } = req.body;

    if (await User.findOne({ email })) {
        return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Nota: El rol se establece por defecto como 'client' en el modelo
    const user = await User.create({ email, password });

    if (user) {
        res.status(201).json({
            _id: user._id,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
        });
    } else {
        res.status(400).json({ message: 'Datos de usuario inválidos' });
    }
};

module.exports = { authUser, registerUser };