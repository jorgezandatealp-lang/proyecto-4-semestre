import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page-card">
      <h1 className="page-title">Página no encontrada</h1>
      <p>Lo sentimos, la página que buscas no existe.</p>
      <Link to="/reportes" className="secondary-link">
        Volver a reportes
      </Link>
    </section>
  );
}

export default NotFound;
