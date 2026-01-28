import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import logo from '../assets/img/logo.jpg';
import '../App.css';

const Navbar = ({ cartCount }) => {
    return (
        <nav className="navbar navbar-expand-lg bg-rosa-principal shadow-sm sticky-top py-2">
            <div className="container">

                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img src={logo} alt="Mil Sabores Logo" className="logo-pasteleria-grande" />
                </Link>


                <button
                    className="navbar-toggler border-0 shadow-none"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menuPrincipal"
                    aria-controls="menuPrincipal"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse" id="menuPrincipal">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3 text-center">
                        <li className="nav-item">
                            <Link className="nav-link nav-principal" to="/">HOME</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-principal" to="/productos">PRODUCTOS</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-principal" to="/nosotros">NOSOTROS</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-principal" to="/blogs">BLOGS</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link nav-principal" to="/contacto">CONTACTO</Link>
                        </li>


                        {localStorage.getItem('correoActivo') === "luyi@admin.com" && (
                            <li className="nav-item">
                                <Link className="nav-link text-danger fw-bold" to="/admin">ADMIN ⚙️</Link>
                            </li>
                        )}
                    </ul>


                    <div className="d-flex flex-column flex-lg-row align-items-center gap-3 mt-3 mt-lg-0">
                        <Link className="btn btn-chocolate-full btn-sm px-4" to="/login">INICIAR SESIÓN</Link>
                        <Link className="btn btn-chocolate-full btn-sm px-4" to="/registro">CREAR CUENTA</Link>

                    
                        <Link className="nav-link position-relative ms-lg-2" to="/carrito">
                            <span className="fs-4">🛒</span>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {cartCount}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;