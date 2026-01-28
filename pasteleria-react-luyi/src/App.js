import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importación de Componentes Globales
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importación de Páginas
import Home from './pages/Home';
import Productos from './pages/Productos';
import Nosotros from './pages/Nosotros';
import Blogs from './pages/Blogs';
import Contacto from './pages/Contacto';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Carrito from './pages/Carrito';
import Admin from './pages/Admin';
import DetalleProducto from './pages/DetalleProducto';
import DetalleBlog from './pages/DetalleBlog';
import RutaProtegida from './components/RutaProtegida';

// Estilos
import './styles/Global.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/Navbar.css';

function App() {
  
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
    const totalItems = carritoGuardado.reduce((acc, item) => acc + item.cantidad, 0);
    setCartCount(totalItems);
  }, []);

  return (
    <Router>
      <div className="app-container d-flex flex-column min-vh-100">
        <Navbar cartCount={cartCount} />

        <div className="content-wrapper flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/carrito" element={<Carrito setCartCount={setCartCount} />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/detalle/:id" element={<DetalleProducto setCartCount={setCartCount} />} />
            <Route
              path="/productos"
              element={<Productos setCartCount={setCartCount} />}
            />
            <Route path="/blog/:id" element={<DetalleBlog />} />
            <Route
              path="/admin"
              element={
                <RutaProtegida>
                  <Admin />
                </RutaProtegida>
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;