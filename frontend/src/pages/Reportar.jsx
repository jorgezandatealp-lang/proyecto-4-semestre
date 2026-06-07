import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReporte } from '../api';

function Reportar({ user }) {
  const [nombre, setNombre] = useState(user?.nombre || '');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!nombre.trim() || !descripcion.trim()) {
      setError('Nombre y descripción son obligatorios');
      return;
    }

    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('descripcion', descripcion);
    if (imagen) {
      formData.append('imagen', imagen);
    }

    setLoading(true);
    try {
      await createReporte(formData);
      setSuccess('Reporte creado correctamente');
      setDescripcion('');
      setImagen(null);
      navigate('/reportes');
    } catch (err) {
      setError(err.message || 'No se pudo crear el reporte');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-card">
      <h1 className="page-title">Crear nuevo reporte</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre del reporte o tu nombre"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Describe el problema o situación"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagen">Imagen opcional</label>
          <input
            id="imagen"
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files?.[0] ?? null)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Guardando...' : 'Enviar reporte'}
        </button>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
      </form>
    </section>
  );
}

export default Reportar;
