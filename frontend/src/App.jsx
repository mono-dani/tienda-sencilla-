import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useStore } from './context/StoreContext';

// Importaciones de Pantallas
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { ShopScreen } from './screens/ShopScreen';
import { CartScreen } from './screens/CartScreen';
import { AdminDashboardScreen } from './screens/AdminDashboardScreen';

// --- COMPONENTES DE RUTAS PROTEGIDAS ---

// Ruta protegida para ADMINISTRADOR
const AdminRoute = ({ children }) => {
    const { user } = useStore();
    // Redirige al login si no es admin
    return user && user.role === 'admin' ? children : <Navigate to="/login" replace />;
};

// Ruta protegida para cualquier USUARIO AUTENTICADO (Cliente o Admin)
const ProtectedRoute = ({ children }) => {
    const { user } = useStore();
    // Redirige al login si no está logueado
    return user ? children : <Navigate to="/login" replace />;
};

// --- HEADER VISIBLE ---
const Header = () => {
    const { user, logout, cart } = useStore();
    const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

    return (
        <header style={headerStyles}>
            <Link to="/" style={linkStyles}>🛍️ Shopee Clon</Link>
            <nav style={navStyles}>
                {user && user.role === 'admin' && (
                    <Link to="/admin/dashboard" style={linkStyles}>Panel Admin</Link>
                )}
                <Link to="/cart" style={linkStyles}>
                    🛒 Carrito ({cartCount})
                </Link>
                {user ? (
                    <button onClick={logout} style={buttonStyles}>
                        Salir ({user.email})
                    </button>
                ) : (
                    <Link to="/login" style={linkStyles}>Iniciar Sesión</Link>
                )}
            </nav>
        </header>
    );
};

// --- COMPONENTE APP PRINCIPAL ---
const App = () => {
    return (
        <BrowserRouter>
            <Header /> 
            <Routes>
                {/* Rutas Públicas */}
                <Route path="/" element={<ShopScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/register" element={<RegisterScreen />} />
                
                {/* Rutas Protegidas de Cliente/Usuario */}
                <Route path="/cart" element={<ProtectedRoute><CartScreen /></ProtectedRoute>} />
                
                {/* Rutas Protegidas de Admin */}
                <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboardScreen /></AdminRoute>} />

                {/* Ruta Catch-all (404) */}
                <Route path="*" element={<h1 style={{textAlign: 'center', marginTop: '50px'}}>404 | Página no encontrada</h1>} />
            </Routes>
        </BrowserRouter>
    );
};

// --- ESTILOS ---
const headerStyles = { 
    background: '#FF5733', 
    color: 'white', 
    padding: '15px 20px', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
};
const navStyles = { 
    display: 'flex', 
    gap: '20px', 
    alignItems: 'center' 
};
const linkStyles = { 
    color: 'white', 
    textDecoration: 'none', 
    fontWeight: 'bold' 
};
const buttonStyles = { 
    padding: '5px 10px', 
    background: '#CC472A', 
    color: 'white', 
    border: 'none', 
    borderRadius: '4px', 
    cursor: 'pointer' 
};

export default App;