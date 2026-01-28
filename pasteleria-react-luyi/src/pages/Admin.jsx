import React, { useEffect, useState } from 'react';
import axios from 'axios'; // Importamos Axios para la persistencia real
import '../App.css';

const Admin = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [productos, setProductos] = useState([]);
    const [editando, setEditando] = useState(null); 
    const [formItem, setFormItem] = useState({});
    const [cargando, setCargando] = useState(true);

    // URL base del backend
    const API_URL = "http://localhost:8080/api/v1/productos";

    // 1. Cargar datos iniciales
    useEffect(() => {
        const cargarDatos = async () => {
            try {
                // Usuarios siguen en LocalStorage por ahora (o puedes crear su API luego)
                const usersData = JSON.parse(localStorage.getItem('usuarios')) || [];
                setUsuarios(usersData);

                // Productos vienen de MySQL
                const res = await axios.get(API_URL);
                setProductos(res.data);
            } catch (error) {
                console.error("Error al conectar con el backend", error);
            } finally {
                setCargando(false);
            }
        };
        cargarDatos();
    }, []);

    // 2. Guardar cambios (POST para nuevos, PUT para editar)
    const guardarCambios = async (tipo) => {
        if (tipo === 'usuario') {
            const nuevos = formItem.isNew
                ? [...usuarios, formItem]
                : usuarios.map(u => u.correo === formItem.correo ? formItem : u);
            setUsuarios(nuevos);
            localStorage.setItem('usuarios', JSON.stringify(nuevos));
            setEditando(null);
        } else {
            try {
                if (formItem.isNew) {
                    // Crear nuevo producto en DB
                    const res = await axios.post(API_URL, {
                        name: formItem.nombre,
                        category: formItem.categoria || "General",
                        price: formItem.precio,
                        description: formItem.descripcion || "Sin descripción"
                    });
                    setProductos([...productos, res.data]);
                } else {
                    // Actualizar producto existente (requiere mapping de campos)
                    await axios.put(`${API_URL}/${formItem.id}`, {
                        name: formItem.nombre,
                        category: formItem.categoria,
                        price: formItem.precio,
                        description: formItem.description
                    });
                    // Recargar lista para ver cambios
                    const res = await axios.get(API_URL);
                    setProductos(res.data);
                }
                setEditando(null);
            } catch (error) {
                alert("Error al guardar en la base de datos");
            }
        }
    };

    // 3. Eliminar (DELETE en el backend)
    const eliminar = async (identificador, tipo) => {
        if (!window.confirm("¿Estás seguro de eliminar este registro?")) return;

        if (tipo === 'usuario') {
            const nuevos = usuarios.filter(u => u.correo !== identificador);
            setUsuarios(nuevos);
            localStorage.setItem('usuarios', JSON.stringify(nuevos));
        } else {
            try {
                // Eliminación física en MySQL
                await axios.delete(`${API_URL}/${identificador}`);
                setProductos(productos.filter(p => p.id !== identificador));
            } catch (error) {
                alert("No se pudo eliminar el producto del servidor");
            }
        }
    };

    if (cargando) return <div className="text-center mt-5">Cargando panel...</div>;

    return (
        <main className="container my-5">
            <h2 className="titulo-artistico text-center mb-4">Panel de Administración - Mil Sabores</h2>

            <ul className="nav nav-pills justify-content-center mb-4" id="adminTab" role="tablist">
                <li className="nav-item">
                    <button className="nav-link active" data-bs-toggle="pill" data-bs-target="#tab-usuarios">Usuarios</button>
                </li>
                <li className="nav-item">
                    <button className="nav-link" data-bs-toggle="pill" data-bs-target="#tab-productos">Productos</button>
                </li>
            </ul>

            <div className="tab-content">
                <div className="tab-pane fade show active" id="tab-usuarios">
                    <div className="d-flex justify-content-between mb-3">
                        <h4>Gestión de Clientes</h4>
                        <button className="btn btn-chocolate-full btn-sm" onClick={() => { setEditando('usuario'); setFormItem({ isNew: true }); }}>+ Nuevo Usuario</button>
                    </div>
                    <table className="table table-hover bg-white shadow-sm rounded">
                        <thead className="bg-rosa-suave">
                            <tr><th>Nombre</th><th>Correo</th><th>Acciones</th></tr>
                        </thead>
                        <tbody>
                            {usuarios.map(u => (
                                <tr key={u.correo}>
                                    <td>{u.nombre}</td>
                                    <td>{u.correo}</td>
                                    <td>
                                        <button className="btn btn-sm btn-warning me-2" onClick={() => { setEditando('usuario'); setFormItem(u); }}>Editar</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => eliminar(u.correo, 'usuario')}>Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="tab-pane fade" id="tab-productos">
                    <div className="d-flex justify-content-between mb-3">
                        <h4>Inventario de Tortas</h4>
                        <button className="btn btn-chocolate-full btn-sm" onClick={() => { setEditando('producto'); setFormItem({ isNew: true }); }}>+ Nuevo Producto</button>
                    </div>
                    <table className="table table-hover bg-white shadow-sm rounded">
                        <thead className="bg-rosa-suave">
                            <tr><th>ID</th><th>Producto</th><th>Precio</th><th>Acciones</th></tr>
                        </thead>
                        <tbody>
                            {productos.map(p => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.name}</td>
                                    <td>${p.price?.toLocaleString()}</td>
                                    <td>
                                        {/* Mapeamos p a formItem para el modal, ajustando nombres de campos */}
                                        <button className="btn btn-sm btn-warning me-2" onClick={() => { 
                                            setEditando('producto'); 
                                            setFormItem({ ...p, nombre: p.name, precio: p.price }); 
                                        }}>Editar</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => eliminar(p.id, 'producto')}>Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {editando && (
                <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header bg-rosa-suave">
                                <h5 className="modal-title">Gestionar {editando}</h5>
                                <button className="btn-close" onClick={() => setEditando(null)}></button>
                            </div>
                            <div className="modal-body">
                                <input className="form-control mb-2" placeholder="Nombre" value={formItem.nombre || ''} onChange={e => setFormItem({ ...formItem, nombre: e.target.value })} />
                                {editando === 'usuario' ? (
                                    <input className="form-control mb-2" placeholder="Correo" value={formItem.correo || ''} onChange={e => setFormItem({ ...formItem, correo: e.target.value })} disabled={!formItem.isNew} />
                                ) : (
                                    <>
                                        <input className="form-control mb-2" type="number" placeholder="Precio" value={formItem.precio || ''} onChange={e => setFormItem({ ...formItem, precio: parseInt(e.target.value) })} />
                                        <input className="form-control mb-2" placeholder="Categoría (ej: Tortas Cuadradas)" value={formItem.categoria || formItem.category || ''} onChange={e => setFormItem({ ...formItem, categoria: e.target.value })} />
                                    </>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setEditando(null)}>Cancelar</button>
                                <button className="btn btn-chocolate-full" onClick={() => guardarCambios(editando)}>Guardar en DB</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Admin;