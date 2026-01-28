import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Global.css';
import '../styles/Navbar.css';
import '../App.css';

const Home = () => {
    return (
        <main>
            <section className="container-principal my-5">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6 text-center text-lg-start">
                        <h1 className="titulo-brand display-3">TIENDA ONLINE</h1>
                        <p className="lead mb-4">
                            Ofrecemos una experiencia dulce y memorable con productos de alta calidad,
                            manteniendo nuestra tradición por más de **50 años**.
                        </p>
                        <Link to="/productos" className="btn-chocolate px-5 py-3 fs-5 text-decoration-none shadow">
                            Ver productos
                        </Link>
                    </div>

                    <div className="col-lg-6">
                        <div className="card border-0 shadow-lg rounded-5 overflow-hidden position-relative">
                            <div className="position-absolute top-0 start-0 m-3">
                                <span className="badge bg-chocolate p-2 px-3 shadow text-white fw-bold">
                                    ⭐ Especialidad del Mes
                                </span>
                            </div>
                            <div className="row g-0">
                                <div className="col-sm-5">
                                    <img
                                        src={require('../assets/img/pi001.jpg')}
                                        className="img-fluid h-100 object-fit-cover"
                                        alt="Torta Destacada"
                                    />
                                </div>
                                <div className="col-sm-7 bg-crema-suave p-4 d-flex flex-column justify-content-center">
                                    <h3 className="titulo-artistico h2 mb-2">Mousse de Chocolate</h3>
                                    <p className="small text-muted mb-3">
                                        Postre individual cremoso y suave, hecho con chocolate de alta calidad.
                                    </p>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="fw-bold text-chocolate fs-4">$5.000</span>
                                        <Link to="/productos" className="btn btn-link text-chocolate fw-bold text-decoration-none p-0">
                                            LO QUIERO →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="container my-5 text-center">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 bg-white h-100">
                                <span className="fs-1">🚚</span>
                                <h5 className="mt-3 text-chocolate fw-bold">Despacho Veloz</h5>
                                <p className="small text-muted">Entregamos en menos de 24 horas en todo Santiago.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 bg-white h-100">
                                <span className="fs-1">🍰</span>
                                <h5 className="mt-3 text-chocolate fw-bold">Ingredientes Premium</h5>
                                <p className="small text-muted">Usamos chocolate real y frutas frescas de estación.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm rounded-4 bg-white h-100">
                                <span className="fs-1">🔒</span>
                                <h5 className="mt-3 text-chocolate fw-bold">Pago Seguro</h5>
                                <p className="small text-muted">Tus datos están protegidos con la mejor tecnología.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-rosa-suave py-5 mt-5">
                    <div className="container text-center">
                        <h3 className="titulo-artistico mb-4">Clientes Felices</h3>
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                <div className="card border-0 shadow-sm p-4 rounded-4">
                                    <p className="fst-italic">"La torta de chocolate de Mil Sabores es la mejor que he probado en Santiago. ¡Llegó perfecta y a tiempo!"</p>
                                    <p className="fw-bold mb-0">— Marcela Rodríguez</p>
                                    <div className="text-warning">★★★★★</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </main>
    );
};

export default Home;