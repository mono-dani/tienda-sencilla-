import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useStore } from '../context/StoreContext';

export const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login, user, API_URL } = useStore();

    // Si ya está logueado, redirigir inmediatamente
    useEffect(() => {
        if (user) {
            if (user.role === 'admin') {
                navigate('/admin/dashboard', { replace: true });
            } else {
                navigate('/', { replace: true });
            }
        }
    }, [user, navigate]);


    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const { data } = await axios.post(`${API_URL}/users/login`, { email, password });
            
            login(data); // Guarda usuario, rol y token en el contexto y localStorage

            // CLAVE: Redirección Basada en Rol
            if (data.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error de inicio de sesión. Verifica credenciales.');
        }
    };

    return (
        <div style={styles.container}>
            <h2>🔑 Iniciar Sesión</h2>
            {error && <p style={styles.error}>{error}</p>}
            <form onSubmit={submitHandler} style={styles.form}>
                <input 
                    type="email" 
                    placeholder="Email (p. ej: cliente@mail.com)" 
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
                <button type="submit" style={styles.button}>Entrar</button>
            </form>
            <p style={styles.linkText}>
                ¿No tienes cuenta? <Link to="/register" style={{color: '#FF5733'}}>Regístrate</Link>
            </p>
        </div>
    );
};

const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: '#fff' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '10px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '16px' },
    button: { padding: '10px', background: '#FF5733', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' },
    error: { color: 'red', marginBottom: '10px', backgroundColor: '#fee', padding: '10px', borderRadius: '4px' },
    linkText: { textAlign: 'center', marginTop: '15px' }
};