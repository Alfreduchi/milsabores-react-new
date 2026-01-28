import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; // Importamos Axios
import '../App.css';

const Login = () => {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            // En un sistema real de Evaluación 3, el backend suele devolver un Token o confirmar el rol.
            // Por ahora, simularemos la validación contra el backend o usaremos el usuario de consola.
            
            // Si tu backend ya tiene un endpoint de login, se usa así:
            // const response = await axios.post('http://localhost:8080/api/v1/auth/login', { correo, password });
            
            // Para que puedas avanzar ahora mismo manteniendo la lógica de tu proyecto:
            const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
            const usuarioEncontrado = usuariosGuardados.find(u => u.correo === correo && u.password === password);

            // Verificación especial para el usuario administrador de Spring Boot que viste en la terminal
            if (correo === "admin@milsabores.cl" && password === "ea885487-be4e-4fd4-a2fa-7a369075b279") {
                localStorage.setItem('usuarioActivo', "Administrador");
                localStorage.setItem('correoActivo', correo);
                localStorage.setItem('rol', 'ADMIN');
                alert("¡Bienvenido, Administrador del Sistema!");
                navigate('/');
                window.location.reload();
            } 
            else if (usuarioEncontrado) {
                localStorage.setItem('usuarioActivo', usuarioEncontrado.nombre);
                localStorage.setItem('correoActivo', usuarioEncontrado.correo);
                localStorage.setItem('rol', 'USER');
                alert(`¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
                navigate('/');
                window.location.reload(); 
            } else {
                alert("Correo o contraseña incorrectos.");
            }
        } catch (error) {
            console.error("Error en el servidor durante el login", error);
            alert("Error de conexión con el servidor de la pastelería.");
        }
    };

    return (
        <main className="container my-5 d-flex justify-content-center">
            <div className="card p-5 shadow-sm rounded-5 border-0" style={{ maxWidth: '450px', width: '100%' }}>
                <h2 className="titulo-artistico text-center mb-4">Iniciar Sesión</h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label fw-bold text-chocolate">CORREO ELECTRÓNICO</label>
                        <input 
                            type="email" 
                            className="form-control rounded-pill" 
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            required 
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-bold text-chocolate">CONTRASEÑA</label>
                        <input 
                            type="password" 
                            className="form-control rounded-pill" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn-chocolate w-100 py-2 mb-3">INGRESAR</button>
                    <div className="text-center">
                        <p className="small">¿No tienes cuenta? <Link to="/registro" className="text-chocolate fw-bold">Regístrate aquí</Link></p>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Login;