import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchReporteById, updateReporte } from '../api';

function EditarReporte() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reporte, setReporte] = useState(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [eliminarImagen, setEliminarImagen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let mounted = true;

    fetchReporteById(id)
      .then((data) => {
        if (!mounted) return;
        setReporte(data);
        setNombre(data.nombre || '');
        setDescripcion(data.descripcion || '');
      })
      .catch((err) => setError(err.message || 'No se pudo cargar el reporte'))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [id]);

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
    if (eliminarImagen) {
      formData.append('eliminarImagen', 'true');
    }

    setSaving(true);

    try {
      await updateReporte(id, formData);
      setSuccess('Reporte actualizado correctamente');
      navigate('/reportes');
    } catch (err) {
      setError(err.message || 'No se pudo actualizar el reporte');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="alert">Cargando información del reporte...</div>;
  }

  if (!reporte) {
    return <div className="error">No se encontró el reporte.</div>;
  }

  return (
    <section className="page-card">
      <h1 className="page-title">Editar reporte</h1>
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

        {reporte.imagen && (
          <div className="form-group">
            <label>Imagen actual</label>
            <img src={`/${reporte.imagen}`} alt="Imagen actual del reporte" className="report-preview" />
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={eliminarImagen}
                onChange={(e) => setEliminarImagen(e.target.checked)}
              />
              Eliminar imagen actual
            </label>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="imagen">Subir nueva imagen</label>
          <input
            id="imagen"
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files?.[0] ?? null)}
          />
        </div>

        <button type="submit" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </button>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
      </form>
    </section>
  );
}

export default EditarReporte;
