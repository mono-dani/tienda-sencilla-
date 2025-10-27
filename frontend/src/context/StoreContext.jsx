import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';

// --- Configuración ---
const API_URL = 'http://localhost:5000/api'; // <--- ¡Asegúrate de que el backend corra aquí!

// --- Contexto ---
const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
    // Inicialización segura desde localStorage
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('userInfo')) || null);
    const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cartItems')) || []);
    const [products, setProducts] = useState([]);

    // Sincroniza el carrito con localStorage
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cart));
    }, [cart]);

    // --- Lógica de Autenticación ---
    const login = (userInfo) => {
        setUser(userInfo);
        localStorage.setItem('userInfo', JSON.stringify(userInfo));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('userInfo');
        setCart([]);
    };

    // --- Lógica del Carrito ---
    const addToCart = (product) => {
        const existItem = cart.find(x => x._id === product._id);
        if (existItem) {
            setCart(cart.map(x => 
                x._id === existItem._id ? { ...x, qty: x.qty + 1 } : x
            ));
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    const removeFromCart = (id) => {
        setCart(prevCart => {
            const existItem = prevCart.find(x => x._id === id);
            
            if (!existItem) return prevCart; // No existe, no hacer nada

            if (existItem.qty === 1) {
                // Si la cantidad es 1, quita el producto del carrito
                return prevCart.filter(x => x._id !== id);
            } else {
                // Si la cantidad es mayor a 1, resta 1
                return prevCart.map(x => 
                    x._id === id ? { ...x, qty: x.qty - 1 } : x
                );
            }
        });
    };
    
    // Función para obtener productos (envuelta en useCallback para estabilidad)
    const fetchProducts = useCallback(async () => {
        try {
            const { data } = await axios.get(`${API_URL}/products`);
            setProducts(data);
        } catch (error) {
            // Este console.error puede ser la causa de que NO veas la tienda si el backend falla.
            console.error("Error al cargar productos (Backend):", error.message);
        }
    }, []); // Dependencias vacías: esta función nunca cambiará.

    return (
        <StoreContext.Provider value={{ 
            user, login, logout, 
            cart, addToCart, removeFromCart, setCart,
            products, fetchProducts, API_URL
        }}>
            {children}
        </StoreContext.Provider>
    );
};