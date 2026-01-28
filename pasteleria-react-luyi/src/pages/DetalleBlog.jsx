import { useParams, useNavigate } from 'react-router-dom';
import { blogsData } from '../data/blogs';
import '../App.css';

const DetalleBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const noticia = blogsData.find(b => b.id === parseInt(id));

    if (!noticia) return <p>Entrada no encontrada</p>;

    return (
        <div className="container my-5 p-5 bg-white rounded-5 shadow">
            <h1 className="titulo-artistico mb-4">{noticia.titulo}</h1>
            <img src={noticia.imagen} className="img-fluid rounded-4 mb-4" alt={noticia.titulo} />
            <div className="contenido-blog fs-5 text-secondary">
                {noticia.contenido}
            </div>
            <button onClick={() => navigate(-1)} className="btn-chocolate mt-4">
                Volver a Blogs
            </button>
        </div>
    );
};
export default DetalleBlog;