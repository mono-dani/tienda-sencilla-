import React, { useEffect } from 'react';
import { useStore } from '../context/StoreContext';

export const ShopScreen = () => {
    const { products, fetchProducts, addToCart, user } = useStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleAddToCart = (product) => {
        if (!user) {
            alert('Debes iniciar sesión para agregar productos al carrito.');
            return;
        }
        addToCart(product);
        alert(`Agregado: ${product.name}`);
    };

    return (
        <div style={styles.container}>
            <h2>🛒 Tienda Virtual (Estilo Sencillo Shopee)</h2>
            <div style={styles.grid}>
                {products.length === 0 ? (
                    <p>Cargando productos o la tienda está vacía. ¡Asegúrate de tener productos en MongoDB!</p>
                ) : (
                    products.map(product => (
                        <div key={product._id} style={styles.card}>
                            <img src={product.image} alt={product.name} style={styles.image} />
                            <h4>{product.name}</h4>
                            <p style={styles.price}>${product.price.toFixed(2)}</p>
                            <p style={styles.description}>{product.description.substring(0, 50)}...</p>
                            <button onClick={() => handleAddToCart(product)} style={styles.button}>
                                Agregar al Carrito
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { maxWidth: '1200px', margin: '20px auto', padding: '20px', fontFamily: 'Arial, sans-serif' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' },
    card: { border: '1px solid #eee', padding: '15px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    image: { width: '100%', height: '150px', objectFit: 'cover', marginBottom: '10px', borderRadius: '4px' },
    price: { fontWeight: 'bold', color: '#FF5733', margin: '5px 0' },
    description: { fontSize: '12px', color: '#666', minHeight: '30px' },
    button: { padding: '8px', background: '#FF5733', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px', width: '100%' }
};