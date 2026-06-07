const express = require("express");
const router = express.Router();

const User = require("../models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================================
// REGISTER
// ==========================================

/**
 * @swagger
 * /api/users/register:
 *   post:
 *     summary: Registrar usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               rol:
 *                 type: string
 *                 example: alumno
 *     responses:
 *       200:
 *         description: Usuario registrado correctamente
 */

router.post("/register", async (req, res) => {

  try {

    const {
      nombre,
      email,
      password,
      rol
    } = req.body;

    if (!nombre || !email || !password || !rol) {

      return res.status(400).json({
        error: "Campos incompletos"
      });

    }

    const existe = await User.findOne({ email });

    if (existe) {

      return res.status(400).json({
        error: "El usuario ya existe"
      });

    }

    const hash = await bcrypt.hash(password, 10);

    const nuevoUsuario = new User({
      nombre,
      email,
      password: hash,
      rol
    });

    await nuevoUsuario.save();

    res.json({
      mensaje: "Usuario registrado correctamente"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// LOGIN
// ==========================================

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso
 */

router.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const usuario = await User.findOne({ email });

    if (!usuario) {

      return res.status(400).json({
        error: "Usuario no encontrado"
      });

    }

    const passwordCorrecta = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!passwordCorrecta) {

      return res.status(400).json({
        error: "Contraseña incorrecta"
      });

    }

    const token = jwt.sign({

      id: usuario._id,
      rol: usuario.rol

    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h"
    });

    res.json({
      mensaje: "Login exitoso",
      token
      ,
      user: {
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// GET TODOS LOS USUARIOS
// ==========================================

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener usuarios
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */

router.get("/", async (req, res) => {

  try {

    const usuarios = await User.find();

    res.json(usuarios);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// GET USUARIO POR ID
// ==========================================

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 */

router.get("/:id", async (req, res) => {

  try {

    const usuario = await User.findById(req.params.id);

    if (!usuario) {

      return res.status(404).json({
        error: "Usuario no encontrado"
      });

    }

    res.json(usuario);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// PUT USUARIO
// ==========================================

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Actualizar usuario
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       404:
 *         description: Usuario no encontrado
 */

router.put("/:id", async (req, res) => {

  try {

    const {
      nombre,
      email,
      rol
    } = req.body;

    const usuario = await User.findById(req.params.id);

    if (!usuario) {

      return res.status(404).json({
        error: "Usuario no encontrado"
      });

    }

    if (nombre) usuario.nombre = nombre;
    if (email) usuario.email = email;
    if (rol) usuario.rol = rol;

    await usuario.save();

    res.json(usuario);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// DELETE USUARIO
// ==========================================

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Eliminar usuario
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 */

router.delete("/:id", async (req, res) => {

  try {

    const usuario = await User.findById(req.params.id);

    if (!usuario) {

      return res.status(404).json({
        error: "Usuario no encontrado"
      });

    }

    await usuario.deleteOne();

    res.json({
      mensaje: "Usuario eliminado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


module.exports = router;