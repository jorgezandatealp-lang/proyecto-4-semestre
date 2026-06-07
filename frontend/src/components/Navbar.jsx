import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <header className="site-header">
      <Link to="/" className="site-brand">
        Reportes Escolares
      </Link>
      <nav className="site-nav" aria-label="Navegación principal">
        {user ? (
          <>
            <Link to="/reportes">Reportes</Link>
            <Link to="/reportar">Nuevo reporte</Link>
            <Link to="/perfil">Mi perfil</Link>
            <button type="button" onClick={onLogout}>
              Cerrar sesión
            </button>
            <span className="role-badge">{user.rol}</span>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Registro</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
