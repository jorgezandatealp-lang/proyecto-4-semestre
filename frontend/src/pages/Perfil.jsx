function Perfil({ user }) {
    if (!user) {
        return null;
    }

    return (
        <section className="page-card">
            <h1 className="page-title">Mi perfil</h1>
            <div className="form-group">
                <label>Nombre</label>
                <div className="read-only-field">{user.nombre}</div>
            </div>
            <div className="form-group">
                <label>Correo</label>
                <div className="read-only-field">{user.email}</div>
            </div>
            <div className="form-group">
                <label>Rol</label>
                <div className="read-only-field">{user.rol}</div>
            </div>
            <p>En este perfil puedes ver tu información y regresar a los reportes.</p>
        </section>
    );
}

export default Perfil;
