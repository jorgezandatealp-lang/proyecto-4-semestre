import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchReportes, deleteReporte } from '../api';

function Reportes({ user }) {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterRol, setFilterRol] = useState('todos');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError('');

    fetchReportes()
      .then((data) => setReportes(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'Error al cargar reportes'))
      .finally(() => setLoading(false));
  }, []);

  const filteredReportes = useMemo(() => {
    return reportes.filter((reporte) => {
      const matchesSearch = [reporte.nombre, reporte.descripcion]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());

      if (!matchesSearch) {
        return false;
      }

      if (filterRol === 'con-imagen') {
        return Boolean(reporte.imagen);
      }

      if (filterRol === 'sin-imagen') {
        return !reporte.imagen;
      }

      return true;
    });
  }, [reportes, search, filterRol]);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este reporte?')) return;

    try {
      await deleteReporte(id);
      setReportes((current) => current.filter((reporte) => reporte._id !== id));
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el reporte');
    }
  };

  const formatDate = (value) => {
    if (!value) return 'Fecha desconocida';
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value));
  };

  const total = reportes.length;
  const visibles = filteredReportes.length;

  return (
    <section className="page-card">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Reportes</h1>
          <p>{user?.rol === 'maestro' ? 'Administra todos los reportes desde aquí.' : 'Revisa tus reportes y crea nuevos fácilmente.'}</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <strong>{total}</strong>
            <span>Reportes totales</span>
          </div>
          <div className="stat-card">
            <strong>{visibles}</strong>
            <span>Reportes visibles</span>
          </div>
        </div>
      </div>

      <div className="filters-row">
        <input
          type="search"
          placeholder="Buscar por nombre o descripción"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterRol} onChange={(e) => setFilterRol(e.target.value)}>
          <option value="todos">Todos</option>
          <option value="con-imagen">Con imagen</option>
          <option value="sin-imagen">Sin imagen</option>
        </select>
      </div>

      {loading && <div className="alert">Cargando reportes...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && visibles === 0 && (
        <div className="alert">No se encontraron reportes con esos criterios.</div>
      )}

      <div className="report-grid">
        {filteredReportes.map((reporte) => (
          <article key={reporte._id} className="report-card">
            {reporte.imagen && (
              <img src={`/${reporte.imagen}`} alt={`Imagen del reporte ${reporte._id}`} />
            )}
            <div className="report-card-content">
              <h3>{reporte.nombre || 'Anónimo'}</h3>
              <p>{reporte.descripcion}</p>
              <p className="meta-text">{formatDate(reporte.fecha)}</p>
              <div className="report-actions">
                <button type="button" onClick={() => navigate(`/editar/${reporte._id}`)}>
                  Editar
                </button>
                <button
                  type="button"
                  className="secondary-link"
                  onClick={() => handleDelete(reporte._id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reportes;
