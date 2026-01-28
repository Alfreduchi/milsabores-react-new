import React from 'react';
import '../styles/Global.css';
import '../styles/Footer.css';
import '../App.css';

const Footer = () => {
    return (
        <footer className="footer-pasteleria mt-auto py-4">
            <div className="container text-center">
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <h5 className="text-chocolate fw-bold">MIL SABORES</h5>
                        <p className="small">Endulzando tus momentos desde hace 50 años en Santiago.</p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h5 className="text-chocolate fw-bold">CONTACTO</h5>
                        <p className="small mb-1">📍 Av. Independencia 1234, Conchalí</p>
                        <p className="small">📞 +56 9 1234 5678</p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h5 className="text-chocolate fw-bold">SÍGUENOS</h5>
                        <div className="d-flex justify-content-center gap-3">
                            <span className="fs-4">📸</span>
                            <span className="fs-4">Facebook</span>
                            <span className="fs-4">TikTok</span>
                        </div>
                    </div>
                </div>
                <hr className="border-chocolate-fino" />
                <p className="small mb-0 text-muted">© 2026 Pastelería Mil Sabores - Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;