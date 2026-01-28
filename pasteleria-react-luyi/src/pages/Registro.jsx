import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Importamos Axios
import '../App.css';
import { regiones } from '../data/regiones';

const Registro = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nombre: '',
        correo: '',
        confirmarCorreo: '',
        password: '',
        confirmarPassword: '',
        telefono: '+569',
        fechaNacimiento: '',
        region: '',
        comuna: '',
        codigoPromocional: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegistro = async (e) => {
        e.preventDefault();

        // Validaciones locales
        if (formData.correo !== formData.confirmarCorreo) {
            return alert("Los correos electrónicos no coinciden");
        }
        if (formData.password !== formData.confirmarPassword) {
            return alert("Las contraseñas no coinciden");
        }

        try {
            // Enviamos los datos al Backend (XAMPP/Spring Boot)
            // Asegúrate de tener este endpoint creado en tu Java
            await axios.post('http://localhost:8080/api/v1/usuarios', {
                nombre: formData.nombre,
                correo: formData.correo,
                password: formData.password,
                telefono: formData.telefono,
                fechaNacimiento: formData.fechaNacimiento,
                region: formData.region,
                comuna: formData.comuna
            });

            // También lo guardamos en localStorage para compatibilidad con tu lógica actual
            const usuariosLocal = JSON.parse(localStorage.getItem('usuarios')) || [];
            usuariosLocal.push(formData);
            localStorage.setItem('usuarios', JSON.stringify(usuariosLocal));

            alert("¡Registro exitoso! Los datos se han guardado en la base de datos.");
            navigate('/login');
        } catch (error) {
            console.error("Error al registrar usuario:", error);
            alert("Hubo un error al conectar con el servidor. Verifica que el backend esté corriendo.");
        }
    };

    return (
        <main className="container my-5 d-flex justify-content-center">
            <div className="card-registro p-5 shadow-sm rounded-4 bg-white w-100" style={{ maxWidth: '800px' }}>
                <h2 className="titulo-artistico text-center mb-4">Registro de usuario</h2>

                <form onSubmit={handleRegistro}>
                    {/* Nombre Completo */}
                    <div className="mb-3">
                        <label className="form-label fw-bold small">NOMBRE COMPLETO</label>
                        <input type="text" name="nombre" className="form-control" onChange={handleChange} required />
                    </div>

                    {/* Correo y Confirmar Correo */}
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold small">CORREO</label>
                            <input type="email" name="correo" className="form-control" onChange={handleChange} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold small">CONFIRMAR CORREO</label>
                            <input type="email" name="confirmarCorreo" className="form-control" onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Contraseña y Confirmar Contraseña */}
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold small">CONTRASEÑA</label>
                            <input type="password" name="password" className="form-control" onChange={handleChange} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold small">CONFIRMAR CONTRASEÑA</label>
                            <input type="password" name="confirmarPassword" className="form-control" onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Teléfono */}
                    <div className="mb-3">
                        <label className="form-label fw-bold small">TELÉFONO (opcional)</label>
                        <input type="text" name="telefono" className="form-control" value={formData.telefono} onChange={handleChange} />
                    </div>

                    {/* Fecha de Nacimiento */}
                    <div className="mb-3">
                        <label className="form-label fw-bold small">FECHA DE NACIMIENTO</label>
                        <input type="date" name="fechaNacimiento" className="form-control" onChange={handleChange} required />
                    </div>

                    {/* Región y Comuna Dinámica */}
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold small">REGIÓN</label>
                            <select
                                name="region"
                                className="form-select"
                                onChange={handleChange}
                                value={formData.region}
                                required
                            >
                                <option value="">-- Seleccione la región --</option>
                                {regiones.map((reg, index) => (
                                    <option key={index} value={reg.region}>{reg.region}</option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-bold small">COMUNA</label>
                            <select
                                name="comuna"
                                className="form-select"
                                onChange={handleChange}
                                value={formData.comuna}
                                required
                                disabled={!formData.region}
                            >
                                <option value="">-- Seleccione la comuna --</option>
                                {regiones
                                    .find(r => r.region === formData.region)
                                    ?.comunas.map((com, index) => (
                                        <option key={index} value={com}>{com}</option>
                                    ))
                                }
                            </select>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-bold small">CÓDIGO PROMOCIONAL</label>
                        <input type="text" name="codigoPromocional" className="form-control" placeholder="Ej: FELICES50" onChange={handleChange} />
                    </div>

                    <div className="text-center">
                        <button type="submit" className="btn-chocolate px-5 py-2 text-uppercase">Registrar</button>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Registro;