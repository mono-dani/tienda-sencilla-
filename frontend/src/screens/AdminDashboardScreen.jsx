import React from 'react';

export const AdminDashboardScreen = () => {
    return (
        <div style={styles.container}>
            <h2 style={{color: '#FF5733'}}>🔑 Panel de Administrador</h2>
            <p style={styles.welcomeText}>Bienvenido, Admin. Tienes acceso completo a la gestión de la tienda.</p>
            
            <div style={styles.cardGrid}>
                <div style={styles.card}>
                    <h3>Gestionar Productos</h3>
                    <p>Crea, edita o elimina artículos de la tienda.</p>
                    <button style={styles.actionButton}>Ir a Productos</button>
                </div>
                <div style={styles.card}>
                    <h3>Ver Pedidos</h3>
                    <p>Revisa el historial de pedidos procesados.</p>
                    <button style={styles.actionButton}>Ir a Pedidos</button>
                </div>
            </div>

            <p style={styles.infoText}>*Nota: En esta implementación, la funcionalidad de gestión (CRUD) no está incluida, pero esta es la interfaz de entrada para implementarla.</p>
        </div>
    );
};

const styles = {
    container: { maxWidth: '900px', margin: '50px auto', padding: '30px', border: '2px solid #FF5733', borderRadius: '10px', textAlign: 'center', backgroundColor: '#fff' },
    welcomeText: { fontSize: '1.1em', marginBottom: '30px', color: '#333' },
    cardGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', marginTop: '20px' },
    card: { 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
        backgroundColor: '#f9f9f9',
        borderLeft: '5px solid #00BFFF'
    },
    actionButton: { 
        padding: '10px 15px', 
        background: '#333', 
        color: 'white', 
        border: 'none', 
        borderRadius: '4px', 
        cursor: 'pointer',
        marginTop: '15px'
    },
    infoText: { marginTop: '30px', fontSize: '0.8em', color: '#666' }
};