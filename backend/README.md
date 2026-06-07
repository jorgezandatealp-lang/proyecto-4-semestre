# 📚 Sistema de Reportes Escolares

Aplicación web desarrollada con Node.js, Express y MongoDB que permite a los alumnos crear reportes escolares y a los maestros administrar dichos reportes mediante roles y autenticación segura.

---

# 🚀 Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Dotenv
- Cors

---

# 🔐 Funcionalidades

## 👨‍🎓 Alumno
- Registro e inicio de sesión
- Crear reportes
- Ver sus reportes
- Editar sus reportes
- Eliminar sus reportes
- Subir imágenes como evidencia

---

## 👨‍🏫 Maestro
- Ver todos los reportes
- Cambiar estado de reportes
- Eliminar reportes

---

# 📂 Estructura del proyecto

```bash
config/
middleware/
models/
routes/
uploads/
server.js
```

---

# ⚙️ Instalación

## 1. Clonar repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

---

## 2. Instalar dependencias

```bash
npm install
```

---

## 3. Crear archivo .env

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/reportes
JWT_SECRET=secreto123
```

---

## 4. Ejecutar proyecto

```bash
node server.js
```

o con nodemon:

```bash
npx nodemon server.js
```

---

# 🔑 Endpoints principales

## Usuarios

### Registro
POST `/api/users/register`

### Login
POST `/api/users/login`

---

## Reportes

### Crear reporte
POST `/api/reportes`

### Obtener reportes
GET `/api/reportes`

### Actualizar reporte
PUT `/api/reportes/:id`

### Eliminar reporte
DELETE `/api/reportes/:id`

---

# 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Autenticación mediante JWT
- Protección de rutas con middleware
- Control de acceso por roles

---

# 📌 Estados del reporte

- Pendiente
- En proceso
- Resuelto

---

# 🎯 Objetivo del proyecto

Crear un sistema escolar que permita a los alumnos reportar situaciones dentro de la institución y que los maestros puedan dar seguimiento y solución a cada caso.

---

# 👨‍💻 Autor

Proyecto desarrollado por Jorge Zandate, Christian Garza, Iker Flores, Karina lazaro, Juan Lozano y Gabriel Santiago