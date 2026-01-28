import React, { useState, useEffect } from 'react';
import '../styles/Global.css';
import '../styles/Carrito.css';
import '../App.css';

const Carrito = ({ setCartCount }) => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const guardados = JSON.parse(localStorage.getItem('carrito')) || [];
        setItems(guardados);
    }, []);

    const totalCompra = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

    const finalizarPedido = () => {
        if (items.length === 0) return;
        alert("¡Pedido recibido! Tu orden de Mil Sabores llegará pronto.");
        localStorage.removeItem('carrito');
        setItems([]);
        setCartCount(0);
    };

    const cambiarCantidad = (codigo, delta) => {
        const nuevosItems = items.map(item => {
            // Ahora comparamos usando el campo 'codigo'
            if (item.codigo === codigo) {
                const nuevaCant = Math.max(1, item.cantidad + delta);
                return { ...item, cantidad: nuevaCant };
            }
            return item;
        });

        setItems(nuevosItems);
        localStorage.setItem('carrito', JSON.stringify(nuevosItems));

        const totalProductos = nuevosItems.reduce((acc, i) => acc + i.cantidad, 0);
        setCartCount(totalProductos);
    };

    const eliminarItem = (codigo) => {
        
        const nuevosItems = items.filter(item => item.codigo !== codigo);

        
        setItems(nuevosItems);

        
        localStorage.setItem('carrito', JSON.stringify(nuevosItems));

        
        const totalProductos = nuevosItems.reduce((acc, i) => acc + i.cantidad, 0);
        setCartCount(totalProductos);
    };

    return (
        <main className="container-fluid min-vh-100 py-5" >
            <h2 className="titulo-artistico text-center mb-5">Tu Carrito de Dulzura</h2>

            <div className="card shadow-lg border-0 rounded-5 overflow-hidden">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-rosa-suave text-chocolate">
                                <tr>
                                    <th className="ps-4 py-3">Producto</th>
                                    <th className="py-3 text-center">Precio</th>
                                    <th className="py-3 text-center">Cantidad</th>
                                    <th className="py-3 text-center">Subtotal</th>
                                    <th className="pe-4 py-3 text-center">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.length > 0 ? (
                                    items.map((item) => (
                                        <tr key={item.codigo}>
                                            <td className="ps-4">
                                                <div className="d-flex align-items-center">
                                                    <img src={item.imagen} alt={item.nombre} className="img-carrito-mini rounded-3 me-3" />
                                                    <span className="fw-bold text-chocolate">{item.nombre}</span>
                                                </div>
                                            </td>
                                            <td className="text-center">${item.precio.toLocaleString()}</td>

                                            
                                            <td className="text-center">
                                                <div className="d-flex align-items-center justify-content-center gap-2">
                                                    <button
                                                        className="btn btn-sm btn-outline-chocolate rounded-circle"
                                                        onClick={() => cambiarCantidad(item.codigo, -1)}
                                                    >
                                                        −
                                                    </button>

                                                    <span className="fw-bold px-2" style={{ minWidth: '30px' }}>
                                                        {item.cantidad}
                                                    </span>

                                                    <button
                                                        className="btn btn-sm btn-outline-chocolate rounded-circle"
                                                        onClick={() => cambiarCantidad(item.codigo, 1)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>

                                            <td className="text-center fw-bold text-chocolate">
                                                ${(item.precio * item.cantidad).toLocaleString()}
                                            </td>
                                            <td className="text-center pe-4">
                                                <button
                                                    className="btn btn-outline-danger btn-sm rounded-pill"
                                                    onClick={() => eliminarItem(item.codigo)}
                                                >
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <p className="text-muted mb-0">Tu carrito está vacío. ¡Ve por una torta!</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card-footer bg-white p-4 border-0">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="text-muted small mb-0">* Los pedidos se entregan en un máximo de 24 horas.</p>
                        </div>
                        <div className="col-md-6 text-end">
                            <h3 className="mb-3">Total: <span className="text-chocolate fw-bold">${totalCompra.toLocaleString()}</span></h3>
                            <button
                                className="btn btn-chocolate-full btn-lg px-5 shadow-sm"
                                onClick={finalizarPedido}
                                disabled={items.length === 0}
                            >
                                FINALIZAR COMPRA
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Carrito;