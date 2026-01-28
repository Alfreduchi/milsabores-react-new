import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Importamos axios para la conexión [cite: 93]
import '../styles/Productos.css';
import '../App.css';

const DetalleProducto = ({ setCartCount }) => {
    const { id } = useParams(); 
    const navigate = useNavigate();
    
    // Estados para manejar el producto del backend [cite: 413-415]
    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Cargar el detalle desde Spring Boot [cite: 294-297, 428-430]
    useEffect(() => {
        const obtenerProducto = async () => {
            try {
                // Llamada al endpoint específico por ID [cite: 361, 398]
                const response = await axios.get(`http://localhost:8080/api/v1/productos/${id}`);
                setProducto(response.data);
            } catch (error) {
                console.error("Error al obtener el detalle del servidor:", error);
            } finally {
                setCargando(false);
            }
        };
        obtenerProducto();
    }, [id]);

    if (cargando) {
        return <div className="container text-center my-5"><h2 className="titulo-artistico">Cargando receta...</h2></div>;
    }

    if (!producto) {
        return (
            <div className="container text-center my-5">
                <h2 className="titulo-artistico">¡Ups! Producto no encontrado</h2>
                <Link to="/productos" className="btn-chocolate mt-3">Volver al catálogo</Link>
            </div>
        );
    }

    const agregarAlCarrito = () => {
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        // Usamos .id que es la llave primaria de tu tabla en XAMPP
        const itemExistente = carrito.find(item => item.id === producto.id);

        if (itemExistente) {
            itemExistente.cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        localStorage.setItem('carrito', JSON.stringify(carrito));
        const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        setCartCount(totalItems);
        
        alert(`${producto.name} añadido al carrito`);
    };

    return (
        <main className="container my-5 animate__animated animate__fadeIn">
            <div className="row bg-white rounded-5 overflow-hidden shadow-lg border-rosa-fino">
                
                {/* LADO IZQUIERDO: Imagen */}
                <div className="col-md-6 p-0">
                    <img 
                        src={producto.imagen || 'https://via.placeholder.com/500'} 
                        alt={producto.name} 
                        className="img-fluid h-100 object-fit-cover"
                        style={{ minHeight: '400px' }}
                    />
                </div>

                {/* LADO DERECHO: Información técnica del backend [cite: 120, 201-231] */}
                <div className="col-md-6 p-5 d-flex flex-column justify-content-center">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb small">
                            <li className="breadcrumb-item"><Link to="/productos">Catálogo</Link></li>
                            <li className="breadcrumb-item active">{producto.category}</li>
                        </ol>
                    </nav>

                    <h1 className="titulo-artistico display-4 mb-3">{producto.name}</h1>
                    <p className="text-muted mb-4 fs-5">{producto.description}</p>
                    
                    <div className="d-flex align-items-center mb-4">
                        <span className="precio-detalle display-5 fw-bold text-chocolate me-3">
                            ${producto.price?.toLocaleString('es-CL')}
                        </span>
                        <span className="badge bg-rosa-suave text-chocolate p-2 rounded-pill px-3">
                            Disponible
                        </span>
                    </div>

                    <div className="d-grid gap-3 d-md-flex mt-4">
                        <button onClick={agregarAlCarrito} className="btn-chocolate btn-lg px-5">
                            🛒 Añadir al Pedido
                        </button>
                        <button onClick={() => navigate(-1)} className="btn btn-outline-chocolate btn-lg rounded-pill">
                            Volver
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default DetalleProducto;