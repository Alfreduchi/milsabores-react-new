import React from 'react';
import { blogsData } from '../data/blogs';
import { Link } from 'react-router-dom';
import '../styles/Global.css';
import '../App.css';

const Blogs = () => {
    return (
        <main className="container my-5 animate__animated animate__fadeIn">
            <h2 className="titulo-artistico text-center mb-5">Nuestro Blog Dulce</h2>
            
            
            <div className="row g-4 justify-content-center">
                {blogsData.map((blog) => (
                    <div className="col-md-6 col-lg-5" key={blog.id}>
                        <div className="card h-100 shadow-sm border-0 rounded-5 overflow-hidden card-blog-hover">
                            
                            <div className="position-relative">
                                <img 
                                    src={blog.imagen} 
                                    className="card-img-top object-fit-cover" 
                                    alt={blog.titulo}
                                    style={{ height: '250px' }}
                                />
                                <div className="position-absolute top-0 end-0 m-3">
                                    <span className="badge bg-rosa-suave text-chocolate shadow-sm">
                                        Novedad
                                    </span>
                                </div>
                            </div>

                            <div className="card-body p-4 d-flex flex-column">
                                <h4 className="titulo-brand h3 mb-3">{blog.titulo}</h4>
                                <p className="text-muted flex-grow-1">
                                    {blog.resumen}
                                </p>
                                
                                
                                <div className="mt-3">
                                    <Link 
                                        to={`/blog/${blog.id}`} 
                                        className="btn-detalles d-inline-block fw-bold text-decoration-none"
                                    >
                                        Leer más →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Blogs;