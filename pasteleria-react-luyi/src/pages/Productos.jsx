import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService'; // Importamos tu nuevo servicio [cite: 375-377]
import '../styles/Productos.css';
import '../App.css';

const Productos = ({ setCartCount }) => {
    // 1. Estados para manejar los datos del Backend [cite: 413-415]
    const [listaProductos, setListaProductos] = useState([]);
    const [categoriaSel, setCategoriaSel] = useState('todos');
    const [cargando, setCargando] = useState(true);

    // 2. Cargar productos desde Spring Boot al iniciar [cite: 428-430]
    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const datos = await getProducts(); // Llama a http://localhost:8080/api/v1/productos [cite: 379-386]
                setListaProductos(datos);
            } catch (error) {
                console.error("Error al traer productos del server", error);
            } finally {
                setCargando(false);
            }
        };
        cargarDatos();
    }, []);

    const agregarAlCarrito = (producto) => {
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        
        // Usamos 'id' que es lo que viene de la base de datos MySQL [cite: 209, 455]
        const itemExistente = carrito.find(item => item.id === producto.id);

        if (itemExistente) {
            itemExistente.cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        localStorage.setItem('carrito', JSON.stringify(carrito));
        const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        setCartCount(totalItems);

        alert(`${producto.name} se añadió al carrito`);
    };

    // 3. Filtrado dinámico con los datos de la DB
    const productosFiltrados = categoriaSel === 'todos'
        ? listaProductos
        : listaProductos.filter(p => p.category === categoriaSel);

    if (cargando) return <div className="text-center mt-5">Cargando delicias...</div>;

    return (
        <main className="container-principal">
            <section className="info-relleno">
                <div className="row">
                    <div className="beneficio-card">
                        <span className="icono-grande">🎂</span>
                        <h4 className="titulo-brand">Calidad Premium</h4>
                    </div>
                    <div className="beneficio-card">
                        <span className="icono-grande">🚚</span>
                        <h4 className="titulo-brand">Envío a Domicilio</h4>
                    </div>
                    <div className="beneficio-card">
                        <span className="icono-grande">⏳</span>
                        <h4 className="titulo-brand">50 Años de Tradición</h4>
                    </div>
                </div>
            </section>

            <section className="filtros mb-4 text-center">
                <label>Filtrar por categoría:</label>
                <select onChange={(e) => setCategoriaSel(e.target.value)} value={categoriaSel}>
                    <option value="todos">Todas las categorías</option>
                    <option value="Tortas Cuadradas">Tortas Cuadradas</option>
                    <option value="Tortas Circulares">Tortas Circulares</option>
                    <option value="Postres Individuales">Postres Individuales</option>
                    <option value="Productos Sin Azúcar">Productos Sin Azúcar</option>
                    <option value="Pastelería Tradicional">Pastelería Tradicional</option>
                    <option value="Productos Sin Gluten">Productos Sin Gluten</option>
                    <option value="Productos Veganos">Productos Veganos</option>
                    <option value="Tortas Especiales">Tortas Especiales</option>
                </select>
            </section>

            <div className="productos-grid">
                {productosFiltrados.map(prod => (
                    <div key={prod.id} className="product-card">
                        <div className="product-image-container">
                            {/* Si no tienes imágenes en la DB, puedes usar una por defecto */}
                            <img src={prod.imagen || 'https://via.placeholder.com/300'} alt={prod.name} />
                        </div>
                        <div className="product-info">
                            {/* Usamos 'name', 'precio' y 'id' según tu modelo de Java [cite: 206-213] */}
                            <h4>{prod.name}</h4>
                            <span className="precio">${prod.price?.toLocaleString()}</span>
                            <Link to={`/detalle/${prod.id}`} className="btn-detalles">Ver Detalles</Link>
                            <button
                                className="btn-chocolate"
                                onClick={() => agregarAlCarrito(prod)}
                            >
                                Añadir al carrito
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Productos;