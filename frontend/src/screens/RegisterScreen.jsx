import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../context/StoreContext';

export const RegisterScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login, API_URL } = useStore();

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        try {
            // El backend registra automáticamente con role: 'client'
            const { data } = await axios.post(`${API_URL}/users/register`, { email, password });
            
            login(data); // Loguea y guarda la info del nuevo cliente
            
            navigate('/'); // Redirige a la tienda
            
        } catch (err) {
            setError(err.response?.data?.message || 'Error en el registro. Intenta con otro email.');
        }
    };

    return (
        <div style={styles.container}>
            <h2>✍️ Crear Cuenta de Cliente</h2>
            {error && <p style={styles.error}>{error}</p>}
            <form onSubmit={submitHandler} style={styles.form}>
                <input 
                    type="email" 
                    placeholder="Email (será tu usuario)" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={styles.input}
                />
                <input 
                    type="password" 
                    placeholder="Contraseña" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={styles.input}
                />
                 <input 
                    type="password" 
                    placeholder="Confirmar Contraseña" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                    required 
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>Registrarse</button>
            </form>
            <p style={styles.linkText}>
                ¿Ya tienes cuenta? <Link to="/login" style={{color: '#FF5733'}}>Iniciar Sesión</Link>
            </p>
        </div>
    );
};

const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: '#fff' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '10px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '16px' },
    button: { padding: '10px', background: '#00BFFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' },
    error: { color: 'red', marginBottom: '10px', backgroundColor: '#fee', padding: '10px', borderRadius: '4px' },
    linkText: { textAlign: 'center', marginTop: '15px' }
};