import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Productos.css';

const ProductCard = ({ producto, alAgregar }) => {
    return (
        <div className="product-card shadow-sm">
            <div className="product-image-container">
                <img src={producto.imagen} alt={producto.nombre} />
            </div>
            
            <div className="product-info p-3">
                <h4 className="titulo-brand">{producto.nombre}</h4>
                <div className="d-flex justify-content-center align-items-baseline gap-2">
                    <span className="precio">${producto.precio.toLocaleString()}</span>
                    
                    <Link to={`/detalle/${producto.codigo}`} className="btn-detalles">
                        Ver Detalles
                    </Link>
                </div>
                
                <div className="product-actions">
                    
                    <button 
                        onClick={() => alAgregar(producto)} 
                        className="btn-agregar"
                    >
                        Añadir al carrito
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;