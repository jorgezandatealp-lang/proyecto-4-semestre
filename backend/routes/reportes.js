const express = require("express");
const router = express.Router();
const Reporte = require("../models/Reporte");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Configuración de multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });


// ==========================================
// POST - Crear reporte
// ==========================================

/**
 * @swagger
 * /api/reportes:
 *   post:
 *     summary: Crear un nuevo reporte
 *     tags: [Reportes]
 *     responses:
 *       200:
 *         description: Reporte creado correctamente
 */
router.post("/", upload.single("imagen"), async (req, res) => {

  console.log("BODY:", req.body);

  try {

    const { descripcion, nombre } = req.body;

    if (!descripcion || !nombre) {
      return res.status(400).json({
        error: "descripcion y nombre son requeridos"
      });
    }

    const nuevoReporte = new Reporte({
      descripcion,
      nombre,
      imagen: req.file ? req.file.path : null
    });

    const guardado = await nuevoReporte.save();

    res.json(guardado);

  } catch (error) {

    console.error("ERROR REAL:", error);

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// GET - Todos los reportes
// ==========================================

/**
 * @swagger
 * /api/reportes:
 *   get:
 *     summary: Obtener todos los reportes
 *     tags: [Reportes]
 *     responses:
 *       200:
 *         description: Lista de reportes
 */
router.get("/", async (req, res) => {

  try {

    const reportes = await Reporte.find();

    res.json(reportes);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// GET - Reporte por ID
// ==========================================

/**
 * @swagger
 * /api/reportes/{id}:
 *   get:
 *     summary: Obtener un reporte por ID
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reporte encontrado
 *       404:
 *         description: Reporte no encontrado
 */
router.get("/:id", async (req, res) => {

  try {

    const reporte = await Reporte.findById(req.params.id);

    if (!reporte) {
      return res.status(404).json({
        error: "Reporte no encontrado"
      });
    }

    res.json(reporte);

  } catch (error) {

    res.status(500).json({
      error: "ID inválido"
    });

  }

});


// ==========================================
// PUT - Actualizar reporte
// ==========================================

/**
 * @swagger
 * /api/reportes/{id}:
 *   put:
 *     summary: Actualizar un reporte por ID
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reporte actualizado correctamente
 *       404:
 *         description: Reporte no encontrado
 */
router.put("/:id", upload.any(), async (req, res) => {

  try {

    const descripcion = req.body?.descripcion;
    const nombre = req.body?.nombre;
    const eliminarImagen = req.body?.eliminarImagen;

    const reporte = await Reporte.findById(req.params.id);

    if (!reporte) {
      return res.status(404).json({
        error: "Reporte no encontrado"
      });
    }

    // Eliminar imagen
    if (eliminarImagen === "true" && reporte.imagen) {

      const ruta = path.join(
        __dirname,
        "..",
        reporte.imagen
      );

      if (fs.existsSync(ruta)) {
        fs.unlinkSync(ruta);
      }

      reporte.imagen = null;

    }

    // Nueva imagen
    if (req.files && req.files.length > 0) {

      if (reporte.imagen) {

        const ruta = path.join(
          __dirname,
          "..",
          reporte.imagen
        );

        if (fs.existsSync(ruta)) {
          fs.unlinkSync(ruta);
        }

      }

      reporte.imagen = req.files[0].path;

    }

    // Actualizar texto
    if (descripcion) {
      reporte.descripcion = descripcion;
    }

    if (nombre) {
      reporte.nombre = nombre;
    }

    await reporte.save();

    res.json(reporte);

  } catch (error) {

    console.error("ERROR REAL:", error);

    res.status(500).json({
      error: error.message
    });

  }

});


// ==========================================
// DELETE - Eliminar reporte
// ==========================================

/**
 * @swagger
 * /api/reportes/{id}:
 *   delete:
 *     summary: Eliminar un reporte
 *     tags: [Reportes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reporte eliminado correctamente
 *       404:
 *         description: Reporte no encontrado
 */
router.delete("/:id", async (req, res) => {

  try {

    const reporte = await Reporte.findById(req.params.id);

    if (!reporte) {
      return res.status(404).json({
        error: "Reporte no encontrado"
      });
    }

    // Eliminar imagen física
    if (reporte.imagen) {

      const ruta = path.join(
        __dirname,
        "..",
        reporte.imagen
      );

      if (fs.existsSync(ruta)) {
        fs.unlinkSync(ruta);
      }

    }

    await reporte.deleteOne();

    res.json({
      mensaje: "Reporte eliminado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

module.exports = router;