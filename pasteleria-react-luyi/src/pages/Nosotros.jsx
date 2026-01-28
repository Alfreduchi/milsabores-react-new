import React from 'react';
import '../styles/Nosotros.css';
import '../App.css';

const Nosotros = () => {
    return (
        <main className="container my-5">
            
            <section className="row align-items-center mb-5">
                <div className="col-md-6">
                    <h2 className="titulo-artistico mb-3">Nuestra Historia</h2>
                    <p className="lead">
                        Pastelería <strong>Mil Sabores</strong> celebra su <strong>50 aniversario</strong> como un referente en la repostería chilena.
                        Fundada con amor y dedicación, hemos mantenido nuestras recetas tradicionales generación tras generación.
                    </p>
                </div>
                <div className="col-md-6 text-center">
                    <img
                        src={require('../assets/img/historia-pasteleria.jpg')}
                        className="img-fluid h-100 object-fit-cover"
                        alt="Torta Destacada"
                    />
                </div>
            </section>

            
            <section className="row g-4 mb-5">
                <div className="col-md-6">
                    <div className="p-4 bg-white rounded-4 shadow-sm h-100 border-start border-4 border-rosa">
                        <h3 className="titulo-artistico h4">Nuestra Misión</h3>
                        <p>Brindar momentos de dulzura inigualables a través de productos artesanales elaborados con los mejores ingredientes y el sello de nuestra tradición familiar.</p>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="p-4 bg-white rounded-4 shadow-sm h-100 border-start border-4 border-rosa">
                        <h3 className="titulo-artistico h4">Nuestra Visión</h3>
                        <p>Ser la pastelería preferida de los hogares chilenos, expandiendo nuestra dulzura sin perder la esencia artesanal que nos caracteriza desde hace medio siglo.</p>
                    </div>
                </div>
            </section>

            
            <section className="text-center py-5 bg-crema rounded-5">
                <h2 className="titulo-artistico mb-4">Equipo de Desarrollo</h2>
                <div className="d-flex justify-content-center">
                    <div className="dev-card p-3">
                        <div className="dev-avatar mx-auto mb-3">👤</div>
                        <h5 className="fw-bold">Luyi Tipiana</h5>
                        <p className="text-muted small">Full Stack Developer</p>
                        <a
                            href="https://github.com/Alfreduchi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-chocolate-full btn-sm px-4"
                        >
                            Ver GitHub
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Nosotros;