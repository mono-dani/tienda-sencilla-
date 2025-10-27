import React from 'react';
import { useStore } from '../context/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const CartScreen = () => {
    const { cart, removeFromCart, user, setCart, API_URL } = useStore();
    const navigate = useNavigate();

    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    
    // ✨ FUNCIÓN CLAVE: SIMULACIÓN DE PAGO ✨
    const placeOrderHandler = async () => {
        if (cart.length === 0) return alert('El carrito está vacío.');
        if (!user) return alert('Debes iniciar sesión para pagar.');
        
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const orderData = {
                cartItems: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price, product: item._id })),
                totalPrice: total,
            };

            // Llama al endpoint de simulación de pago
            const { data } = await axios.post(`${API_URL}/orders`, orderData, config);

            // Mensaje de éxito y limpieza
            alert(data.message); // Muestra: "¡Pago Procesado Exitosamente!"
            setCart([]); // Vacía el carrito local
            navigate('/'); // Redirige a la tienda
            
        } catch (error) {
            alert('Error al procesar el pago: ' + (error.response?.data?.message || 'Error de red'));
        }
    };

    return (
        <div style={styles.container}>
            <h2>🛒 Tu Carrito</h2>
            {cart.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <div>
                    {cart.map(item => (
                        <div key={item._id} style={styles.cartItem}>
                            <span>{item.name} ({item.qty}) x ${item.price.toFixed(2)}</span>
                            <span>Total: ${(item.price * item.qty).toFixed(2)}</span>
                            <button onClick={() => removeFromCart(item._id)} style={styles.removeButton}>Quitar uno</button>
                        </div>
                    ))}
                    <div style={styles.summary}>
                        <h3>Total a Pagar: ${total.toFixed(2)}</h3>
                        <button 
                            onClick={placeOrderHandler} 
                            style={styles.checkoutButton}
                            disabled={!user}
                        >
                            {user ? 'Proceder al Pago (Simulado)' : 'Inicia sesión para pagar'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
// ... estilos sencillos ...
const styles = {
    container: { maxWidth: '800px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' },
    cartItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' },
    removeButton: { background: '#ccc', border: 'none', padding: '5px', borderRadius: '4px', cursor: 'pointer' },
    summary: { marginTop: '20px', paddingTop: '15px', borderTop: '2px solid #FF5733', textAlign: 'right' },
    checkoutButton: { padding: '10px 20px', background: '#00BFFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }
};