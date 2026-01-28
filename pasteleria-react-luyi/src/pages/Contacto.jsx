import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

const Contacto = () => {
    const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Gracias ${form.nombre}, hemos recibido tu mensaje. Te contactaremos pronto.`);
        setForm({ nombre: '', email: '', mensaje: '' });
    };

    return (
        <main className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-8 bg-white p-5 rounded-5 shadow-sm border-rosa-fino">
                    <h2 className="titulo-artistico text-center mb-4">Contáctanos</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Nombre Completo</label>
                            <input 
                                type="text" className="form-control rounded-pill" 
                                value={form.nombre}
                                onChange={(e) => setForm({...form, nombre: e.target.value})}
                                required 
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">Correo Electrónico</label>
                            <input 
                                type="email" className="form-control rounded-pill" 
                                value={form.email}
                                onChange={(e) => setForm({...form, email: e.target.value})}
                                required 
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-bold">¿En qué podemos ayudarte?</label>
                            <textarea 
                                className="form-control rounded-4" rows="4"
                                value={form.mensaje}
                                onChange={(e) => setForm({...form, mensaje: e.target.value})}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-chocolate w-100 py-3 mt-3">Enviar Mensaje</button>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default Contacto;